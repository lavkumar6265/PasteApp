import { Copy } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const ViewPaste = () => {
  const { id } = useParams();
  const pastes = useSelector((state) => state.paste.pastes);

  const paste = pastes.find((paste) => paste._id === id);

  return (
    <div className="w-full min-h-screen py-6 sm:py-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-0">
      <div className="flex flex-col gap-y-4 sm:gap-y-5">

        {/* Title */}
        <input
          type="text"
          placeholder="Title"
          value={paste?.title || ""}
          disabled
          className="w-full text-sm sm:text-base text-black border border-input rounded-md p-2 sm:p-3"
        />

        {/* Editor Container */}
        <div className="w-full flex flex-col rounded border border-gray-300 bg-opacity-10 backdrop-blur-2xl">

          {/* Header */}
          <div className="w-full flex items-center justify-between px-3 sm:px-4 py-2 border-b border-gray-300">
            {/* Window dots */}
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
            </div>

            {/* Copy Button */}
            <button
              onClick={() => {
                navigator.clipboard.writeText(paste?.content || "");
                toast.success("Copied to Clipboard");
              }}
              className="p-1.5 sm:p-2 rounded hover:bg-gray-100 transition"
            >
              <Copy size={18} className="sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Text Area */}
          <textarea
            value={paste?.content || ""}
            disabled
            placeholder="Write your content here..."
            className="w-full p-3 sm:p-4 text-sm sm:text-base resize-none focus:outline-none"
            rows={14}
          />
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
