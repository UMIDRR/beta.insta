function App() {
  const [dark, setDark] = React.useState(false);
  const [modalImg, setModalImg] = React.useState(null);
  const [page, setPage] = React.useState("home");
  const [username, setUsername] = React.useState("");
  const [uploadModal, setUploadModal] = React.useState(false);
  const [file, setFile] = React.useState(null);

  React.useEffect(() => {
    const savedName = localStorage.getItem("username");
    if (savedName) setUsername(savedName);
  }, []);

  const posts = [
    { id: 1, user: "İstifadəçi 1", text: "Ilk post 🚀" },
    { id: 2, user: "İstifadəçi 2", text: "Salam, dünya! 🌍" },
    { id: 3, user: "İstifadəçi 3", text: "😎" },
  ];

  const toggleTheme = () => setDark(!dark);
  const handleCreate = () => {
    localStorage.setItem("username", username);
    setPage("home");
  };
  const handleFileChange = (e) => setFile(URL.createObjectURL(e.target.files[0]));
  const handleUpload = () => {
    if(file){
      alert("Fayl uğurla yükləndi!");
      setUploadModal(false);
      setFile(null);
    }
  };

  const Navbar = () => (
    <nav className={`w-full shadow-md px-6 py-3 relative flex items-center ${dark ? "bg-blue-600" : "bg-white"}`}>
      <div className={`text-xl font-semibold ${dark ? "text-white" : "text-gray-800"}`}>
        {username || "İstifadəçi Adı"}
      </div>
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <button
          onClick={() => setPage("profile")}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
        >
          <svg xmlns="http://www.w3.org/2000/svg"
               fill="none" viewBox="0 0 24 24"
               strokeWidth={1.5} stroke="currentColor"
               className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a8.25 8.25 0 0115 0" />
          </svg>
          <span>Profil</span>
        </button>
      </div>
      <div className="ml-auto flex items-center gap-4">
        <button
          onClick={() => setUploadModal(true)}
          className="w-10 h-10 bg-black p-4 text-white rounded-full hover:bg-blue-700 flex items-center justify-center"
        >
          +
        </button>
        <button
          onClick={toggleTheme}
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            dark ? "bg-blue-800 text-white p-4" : "bg-white text-yellow-500"
          }`}
        >
          {dark ? "🌙" : "☀️"}
        </button>
      </div>
    </nav>
  );

  const Home = () => (
    <main className={`flex-1 mt-20 flex justify-center ${dark ? "bg-blue-600" : "bg-white"} min-h-screen`}>
      <div className="w-full max-w-md flex flex-col gap-6 overflow-y-auto p-4">
        {posts.map(post => {
          const smallSrc = `https://picsum.photos/600/400?random=${post.id}`;
          const bigSrc = smallSrc.replace("600/400", "1200/800");
          return (
            <div
              key={post.id}
              className="bg-white shadow rounded-lg overflow-hidden cursor-pointer"
              onClick={() => setModalImg(bigSrc)}
            >
              <img src={smallSrc} className="w-full" />
              <div className="p-3">
                <h2 className="font-semibold">{post.user}</h2>
                <p className="text-gray-600">{post.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );

  const Profile = () => (
    <div className={`mt-20 flex justify-center ${dark ? "bg-blue-600" : "bg-white"} min-h-screen`}>
      <div className="w-full max-w-md flex flex-col gap-4 p-4">
        <input
          type="text"
          placeholder="İstifadəçi adını yaz..."
          value={username}
          onChange={e => setUsername(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleCreate}
          className="w-24 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Create
        </button>
      </div>
    </div>
  );

  return (
    <div className={`${dark ? "bg-blue-600" : "bg-white"} min-h-screen`}>
      <Navbar />
      {page === "home" ? <Home /> : <Profile />}

      {/* Modal post */}
      {modalImg && (
        <div
          onClick={() => setModalImg(null)}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
        >
          <div className="bg-white rounded-lg overflow-hidden max-w-3xl w-full relative">
            <button
              onClick={() => setModalImg(null)}
              className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center"
            >
              ✕
            </button>
            <img src={modalImg} className="w-full" />
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {uploadModal && (
        <div
          onClick={() => setUploadModal(false)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-800 p-6 rounded shadow-lg flex flex-col gap-4 w-full max-w-md"
          >
            <input type="file" onChange={handleFileChange} className="border p-2 rounded"/>
            {file && (file.endsWith(".mp4") ? (
              <video src={file} controls className="w-full rounded" />
            ) : (
              <img src={file} className="w-full rounded" />
            ))}
            <button
              onClick={handleUpload}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Upload
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
