import { Calendar, Copy, Eye, PencilLine, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { removeFromPastes } from "../redux/pasteSlice";
import { FormatDate } from "../utlis/formatDate";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");

  const handleDelete = (id) => {
    dispatch(removeFromPastes(id));
  };

  const filteredPastes = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen py-10 max-w-[1200px] mx-auto px-4 sm:px-6">
      <div className="flex flex-col gap-y-4">

        {/* Search */}
        <div className="w-full flex px-4 py-2 rounded border border-gray-300">
          <input
            type="search"
            placeholder="Search paste here..."
            className="w-full bg-transparent focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* All Pastes */}
        <div className="flex flex-col border border-gray-300 rounded">
          <h2 className="px-4 text-2xl sm:text-4xl font-bold border-b border-gray-300 py-4">
            All Pastes
          </h2>

          <div className="w-full px-4 py-4 flex flex-col gap-y-5">
            {filteredPastes.length > 0 ? (
              filteredPastes.map((paste) => (
                <div
                  key={paste?._id}
                  className="border border-gray-300 w-full flex flex-col sm:flex-row gap-4 p-4 rounded"
                >
                  {/* Title & Content */}
                  <div className="w-full sm:w-[60%] flex flex-col gap-3">
                    <p className="text-xl sm:text-3xl font-semibold break-words">
                      {paste?.title}
                    </p>
                    <p className="text-sm text-gray-600 line-clamp-3 w-full sm:max-w-[90%]">
                      {paste?.content}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-4 sm:items-end sm:w-[40%]">
                    <div className="flex gap-2 flex-wrap justify-start sm:justify-end">
                      <a
                        href={`/?pasteId=${paste?._id}`}
                        className="p-2 border rounded hover:border-blue-500"
                      >
                        <PencilLine size={20} />
                      </a>

                      <button
                        onClick={() => handleDelete(paste?._id)}
                        className="p-2 border rounded hover:border-pink-500"
                      >
                        <Trash2 size={20} />
                      </button>

                      <a
                        href={`/pastes/${paste?._id}`}
                        target="_blank"
                        className="p-2 border rounded hover:border-orange-500"
                      >
                        <Eye size={20} />
                      </a>

                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(paste?.content);
                          toast.success("Copied to Clipboard");
                        }}
                        className="p-2 border rounded hover:border-green-500"
                      >
                        <Copy size={20} />
                      </button>
                    </div>

                    {/* Date */}
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Calendar size={18} />
                      {FormatDate(paste?.createdAt)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-xl sm:text-2xl text-center text-red-500">
                No Data Found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Paste;
