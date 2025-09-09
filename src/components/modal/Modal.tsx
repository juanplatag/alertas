// Modal.tsx
import { ReactNode } from "react";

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
  children: ReactNode;
  footer?: ReactNode; // Opción de tener contenido en el footer
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  size = "md",
  title,
  children,
  footer,
}) => {
  if (!isOpen) return null;

  const getSizeClasses = () => {
    //console.log(size)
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
        return "md:max-w-[996px] w-[90%]";
      default:
        return "md:max-w-[444px] w-[90%]";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div
        className={`bg-white rounded-lg p-6 shadow-lg transition-all ${getSizeClasses()} w-full max-h-full`}
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-2">
          <h2 className="text-xl font-bold">{title}</h2>
          <button
            className="inline-flex flex-shrink-0 justify-center items-center h-8 w-8 dark:text-gray-200"
            onClick={onClose}
          >
            <i className="ri-close-line text-2xl"></i>
          </button>
        </div>

        {/* Body */}
        <div className="pt-4 overflow-y-auto">
           {children}
        </div>

        {/* Footer */}
        {footer && <div className="border-t pt-2">{footer}</div>}
      </div>
    </div>
  );
};

export default Modal;
