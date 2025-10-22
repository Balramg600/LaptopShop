import React, { useEffect } from "react";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

interface TimerAlertProps {
  title?: string;
  timer?: number;
  onClose?: any;
}

const AlertModal: React.FC<TimerAlertProps> = ({
  title = "Auto close alert!",
  timer = 2000,
  onClose,
}) => {
  useEffect(() => {
    let timerInterval: number;
    MySwal.fire({
      title,
      timer,
      timerProgressBar: true,
      didOpen: () => {
        Swal.showLoading();
        const b = Swal.getHtmlContainer()?.querySelector("b");
        timerInterval = setInterval(() => {
          if (b) b.textContent = `${Swal.getTimerLeft()}`;
        }, 100);
      },
      willClose: () => {
        clearInterval(timerInterval);
        if (onClose) onClose();
      },
    }).then((result) => {
      if (result.dismiss === Swal.DismissReason.timer) {
        console.log("I was closed by the timer");
      }
    });
    return () => clearInterval(timerInterval);
  }, [title, timer, onClose]);

  return null;
};

export default AlertModal;
