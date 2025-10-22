import fs from "fs";
import path from "path";    

export const readJsonFile=async<T>(relativeFilePath:string):Promise<T>=>{
    const filePath=path.join(process.cwd(), relativeFilePath);
    const readStream=fs.createReadStream(filePath,({encoding:'utf-8'}));
    let rawData='';

    for await(const chunk of readStream){
        rawData+=chunk;
    }

    try{
        const data:T=JSON.parse(rawData);
        return data;
    }catch(error:any){
        throw new Error(`Error reading JSON file: ${error.message}`);
    }
}


export const writeJsonFile = async <T>(relativeFilePath: string, data: T): Promise<void> => {
    const filePath = path.join(process.cwd(), relativeFilePath);
    const jsonString = JSON.stringify(data, null, 2);

    await fs.promises.writeFile(filePath, jsonString, { encoding: 'utf-8' });
};