import React, { useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidV4 } from "uuid";
import toast from "react-hot-toast";

export const Home:React.FC = () => {
  const navigate = useNavigate();
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");

  // Coding animation effect
  useEffect(() => {
    const canvas = document.getElementById("matrixCanvas") as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;

    const letters = "01";
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops: number[] = Array(Math.floor(columns)).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00ff88"; // Softer neon green
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };
    const interval = setInterval(draw, 33);
    return () => clearInterval(interval);
  }, []);

  const createNewRoom = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const id = uuidV4();
    setRoomId(id);
    toast.success("Created a new room");
  };

  const joinRoom = () => {
    if (!roomId || !username) {
      toast.error("ROOM ID & Username are required");
      return;
    }
    navigate(`/editor/${roomId}`, {state: { username } });
  };

  const handleInputEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      joinRoom();
    }
  };

  return (
    <div className="relative min-h-screen flex justify-center items-center px-4 overflow-hidden bg-black">
      {/* Coding Animation Background */}
      <canvas
        id="matrixCanvas"
        className="absolute inset-0 w-full h-full opacity-30"
      ></canvas>


      <div className="relative z-10 backdrop-blur-md bg-gray-900/80 p-8 rounded-xl w-full max-w-md shadow-lg border border-gray-700 space-y-6">
        <div className="text-center mb-6">
          <img
            src="/code-sync.png"
            alt="Code Sync Logo"
            className="mx-auto w-20 h-20 mb-4 drop-shadow-md"
          />
          <h2 className="text-2xl font-semibold text-green-400">
            Collaborative Code Editor
          </h2>
          <p className="text-gray-400 mt-1 text-sm">
            Join a room and start coding together in real-time
          </p>
        </div>

        {/* Room ID */}
        <div>
          <label
            htmlFor="roomId"
            className="block text-sm font-medium text-gray-300 mb-1"
          >
            Paste invitation ROOM ID
          </label>
          <input
            type="text"
            id="roomId"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            onKeyUp={handleInputEnter}
            className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Enter ROOM ID"
          />
        </div>

        {/* Username */}
        <div>
          <label
            htmlFor="username"
            className="block text-sm font-medium text-gray-300 mb-1"
          >
            Your Username
          </label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyUp={handleInputEnter}
            className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Enter your username"
          />
        </div>

        {/* Join Button */}
        <button
          onClick={joinRoom}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-md transition duration-200 shadow-sm"
        >
          JOIN ROOM
        </button>

        {/* Create Room */}
        <div className="text-center text-gray-400 text-sm">
          If you don't have an invite, create a{" "}
          <button
            onClick={createNewRoom}
            className="text-green-400 hover:underline font-medium"
          >
            new room
          </button>
        </div>


      </div>
    </div>
  );
};

