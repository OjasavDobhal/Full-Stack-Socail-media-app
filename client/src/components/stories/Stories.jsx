import { useContext } from "react";
import "./stories.scss";
import { AuthContext } from "../../context/authContext";
import { useQuery } from "@tanstack/react-query";
import { makeRequest } from "../../axios";

const Stories = () => {
  const { currentUser } = useContext(AuthContext);

  const { isLoading, error, data } = useQuery(["stories"], () =>
    makeRequest.get("/stories").then((res) => res.data)
  );

  // If currentUser is not loaded yet, avoid rendering null fields
  if (!currentUser) {
    return <div className="stories">Loading user...</div>;
  }

  return (
    <div className="stories">
      {/* Current user story slot */}
      <div className="story">
        <img
          src={currentUser.profilePic ? `/upload/${currentUser.profilePic}` : "/default-avatar.png"}
          alt={currentUser.name || "User"}
        />
        <span>{currentUser.name || "Unknown User"}</span>
        <button title="Add a story">+</button>
      </div>

      {/* Stories from other users */}
      {error
        ? "Something went wrong"
        : isLoading
        ? "Loading..."
        : data?.map((story) => (
            <div className="story" key={story.id}>
              <img src={story.img || "/default-story.png"} alt={story.name || "Story"} />
              <span>{story.name || "Unknown"}</span>
            </div>
          ))}
    </div>
  );
};

export default Stories;
