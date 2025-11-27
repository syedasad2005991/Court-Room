import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Login from "./Login";
import Chatbot from "./Chatbot";
import Leaderboard from "./Leaderboard";
import Privacypolicy from "./privacy-policy";
import Termsandcondition from "./termsandcondition";
import Storygame from "./storygame";
import Senariogame from "./senariogame";
import QuizGame from "./QuizGame";


function App() {
  return (

    
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="login" element={<Login />} />
          <Route path="chatbot" element={<Chatbot />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="termsandcondition" element={<Termsandcondition />} />
          <Route path="privacypolicy" element={<Privacypolicy />} />
          <Route path="storygame" element={<Storygame />} />
          <Route path="senariogame" element={<Senariogame />} />
          <Route path="quiz-game" element={<QuizGame />} />
        </Routes>
      </BrowserRouter>
    </>




  );
}

export default App;
