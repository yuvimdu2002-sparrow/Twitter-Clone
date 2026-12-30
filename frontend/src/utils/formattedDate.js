const formatPostDate = (date) => {
    const postDate = new Date(date);
    const now = new Date();
  
    const diffInSeconds = Math.floor(
      (now - postDate) / 1000
    );
  
    if (diffInSeconds < 60) return "Just now";
  
    const minutes = Math.floor(diffInSeconds / 60);
    if (minutes < 60) return `${minutes}m`;
  
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
  
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d`;
  
    return postDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  export default formatPostDate