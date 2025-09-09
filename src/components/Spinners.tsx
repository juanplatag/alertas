export default function Spinners() {
  return (
    <>
      <div className="p-6">
        <div className="flex justify-center items-center h-screen">
          <div
            className="animate-spin w-20 h-20 border-[3px] border-current border-t-transparent text-danger rounded-full"
            role="status"
            aria-label="loading"
          >
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      </div>
    </>
  );
}
