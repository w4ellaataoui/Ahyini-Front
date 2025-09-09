import "video.js/dist/video-js.css";

import React from "react";
import videojs from "video.js";

require("videojs-contrib-quality-levels");
require("videojs-http-source-selector");
require("videojs-youtube");

export const VideoJS = (props: any) => {
  const videoRef = React.useRef<any>(null);
  const playerRef = React.useRef<any>(null);
  const { options, onReady } = props;

  React.useEffect(() => {
    // Make sure Video.js player is only initialized once
    if (!playerRef.current) {
      const videoElement = videoRef.current;

      if (!videoElement) return;

      const player = (playerRef.current = videojs(videoElement, options, () => {
        videojs.log("player is ready");
        onReady && onReady(player);
      }));

      // You could update an existing player in the `else` block here
      // on prop change, for example:
    } else {
      const player = playerRef.current;
      if (player.src() !== options.sources[0].src) {
        player.autoplay(options.autoplay);
        player.src(options.sources);
      }
    }
  }, [onReady, options, videoRef]);

  // Dispose the Video.js player when the functional component unmounts
  React.useEffect(() => {
    const player = playerRef.current;

    return () => {
      if (player) {
        player.dispose();
        playerRef.current = null;
      }
    };
  }, [playerRef]);

  return (
    <div className="video-player-hls">
      <div data-vjs-player>
        <video
          ref={videoRef}
          onContextMenu={(e) => e.preventDefault()}
          className="video-js vjs-big-play-centered"
        />
      </div>
    </div>
  );
};

export default VideoJS;
