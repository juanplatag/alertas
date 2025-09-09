// Modal.tsx
import { ReactNode } from "react";
//import { ProgressBar } from "@react-pdf-viewer/core";
import { RiCloseLargeFill } from "react-icons/ri";
//import "@react-pdf-viewer/core/lib/styles/index.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  size?:
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "full"; // Tamaño ajustable
  title: string; // Título parametrizable
  url: string;
  footer?: ReactNode; // Opción de tener contenido en el footer
}

const ModalPdf: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  size = "md",
  title,
  url,
  footer,
}) => {
  if (!isOpen) return null;



  const getSizeClasses = () => {
    switch (size) {
      case "xs":
        return "md:max-w-[332px] w-[90%]";
      case "sm":
        return "md:max-w-[384px] w-[90%]";
      case "md":
        return "md:max-w-[444px] w-[90%]";
      case "lg":
        return "md:max-w-[536px] w-[90%]";
      case "xl":
        return "md:max-w-[628px] w-[90%]";
      case "2xl":
        return "md:max-w-[720px] w-[90%]";
      case "3xl":
        return "md:max-w-[812px] w-[90%]";
      case "4xl":
        return "md:max-w-[904px] w-[90%]";
      case "5xl":
        return "md:max-w-[996px] w-[90%]";
      case "full":
        return "w-screen h-screen";
      default:
        return "md:max-w-[444px] w-[90%]";
    }
  };

  /*const renderLoader = (percentages: number) => (
    <div style={{ width: "240px" }}>
      <ProgressBar progress={Math.round(percentages)} />
    </div>
  );*/

  const getContainerClasses = () => {
    return size === "full"
      ? "w-full h-full flex items-center justify-center"
      : "w-full max-h-full flex items-center justify-center";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className={getContainerClasses()}>
        <div
          className={`bg-white rounded-lg p-2 shadow-lg transition-all ${getSizeClasses()} w-full max-h-full`}
        >
          {/* Header */}
          <div className="flex justify-between items-center border-b pb-1">
            <h2 className="text-xl font-bold">{title}</h2>
            <button
              className="inline-flex flex-shrink-0 justify-center items-center h-8 w-8 dark:text-gray-200"
              onClick={onClose}
            >
              <RiCloseLargeFill />
            </button>
          </div>

          {/* Body */}
          <div className="pt-4 overflow-y-auto">
            {/*<embed src={url}  width="100%" height={500} type="application/pdf"/> */}

            {/*
          <div style={{ position: "relative", width: "100%" }}>
            <div
              style={{
                width: "100%",
                background: "#000",
                height: 45,
                position: "absolute",
              }}
            ></div>
         */}

            {size === "full" ? (
              <iframe id="printf" src={url} width="100%" height={550} />
            ) : (
              <iframe id="printf" src={url} width="100%" height={450} />
            )}
            {/*
           </div>
        
         */}
          </div>

          {/* Footer */}
          {footer && <div className="border-t pt-2">{footer}</div>}
        </div>
      </div>
    </div>
  );
};

export default ModalPdf;
