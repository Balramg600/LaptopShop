import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useEffect } from "react";

const MySwal = withReactContent(Swal);

interface AlertMessageProps {
  title: string;
  icon?: "success" | "error" | "warning" | "info" | "question";
  timer?: number;
  show?: boolean;
}

const AddToCartAlert: React.FC<AlertMessageProps> = ({
  title,
  icon = "success",
  timer = 1500,
}) => {
    // console.log(title, icon)

  useEffect(() => {
  
      MySwal.fire({
        position: "top-end",
        icon,
        title,
        showConfirmButton: false,
        timer,
        toast: true,
      });
    
  }, [title, icon, timer]);

  return null;
};

export default AddToCartAlert;
