import "./rightBar.scss";

const RightBar = () => {
  const suggestions = [
    { name: "Jane Doe", img: "https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg?auto=compress&cs=tinysrgb&w=1600" },
    { name: "Jane Doe", img: "https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg?auto=compress&cs=tinysrgb&w=1600" },
  ];

  const activities = [
    { name: "Jane Doe", img: "https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg?auto=compress&cs=tinysrgb&w=1600", action: "changed their cover picture", time: "1 min ago" },
    { name: "Jane Doe", img: "https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg?auto=compress&cs=tinysrgb&w=1600", action: "changed their cover picture", time: "1 min ago" },
    { name: "Jane Doe", img: "https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg?auto=compress&cs=tinysrgb&w=1600", action: "changed their cover picture", time: "1 min ago" },
    { name: "Jane Doe", img: "https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg?auto=compress&cs=tinysrgb&w=1600", action: "changed their cover picture", time: "1 min ago" },
  ];

  const onlineFriends = Array(11).fill({
    name: "Jane Doe",
    img: "https://images.pexels.com/photos/4881619/pexels-photo-4881619.jpeg?auto=compress&cs=tinysrgb&w=1600",
  });

  return (
    <div className="rightBar">
      <div className="container">
        
        {/* Suggestions */}
        <div className="item">
          <span>Suggestions For You</span>
          {suggestions.map((user, index) => (
            <div className="user" key={index}>
              <div className="userInfo">
                <img src={user.img} alt={user.name} />
                <span>{user.name}</span>
              </div>
              <div className="buttons">
                <button>follow</button>
                <button>dismiss</button>
              </div>
            </div>
          ))}
        </div>

        {/* Latest Activities */}
        <div className="item">
          <span>Latest Activities</span>
          {activities.map((activity, index) => (
            <div className="user" key={index}>
              <div className="userInfo">
                <img src={activity.img} alt={activity.name} />
                <p>
                  <span>{activity.name}</span> {activity.action}
                </p>
              </div>
              <span>{activity.time}</span>
            </div>
          ))}
        </div>

        {/* Online Friends */}
        <div className="item">
          <span>Online Friends</span>
          {onlineFriends.map((friend, index) => (
            <div className="user" key={index}>
              <div className="userInfo">
                <img src={friend.img} alt={friend.name} />
                <div className="online" />
                <span>{friend.name}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default RightBar;
