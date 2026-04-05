import React from "react";

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background-light">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-foreground/20 border-t-foreground rounded-full animate-spin"></div>
        <p className="text-foreground/60 text-sm animate-pulse">Loading...</p>
      </div>
    </div>
  );
};

export default Loader;
