import React, {useRef} from 'react';
import YoutubePlayer from 'react-native-youtube-iframe';

export const getYoutubeIdFromURL = url => {
  if (url.includes('?')) {
    const arr = url.split('?');
    arr.pop();

    url = arr[0];
  }

  const arr = url.split(/(vi\/|v%3D|v=|\/v\/|youtu\.be\/|\/embed\/)/);

  const youtubeId = undefined !== arr[2] ? arr[2].split(/[^\w-]/i)[0] : arr[0];

  if (youtubeId.includes('https://youtu.be/')) {
    return youtubeId.replace('https://youtu.be/', '');
  }

  return youtubeId;
};

function YouTubeShortItems({visible, playing, url, layout, onProgress, ref}) {
  const youtubeId = getYoutubeIdFromURL(url);
  const YoutubeIframeRef = useRef();

  return (
    <YoutubePlayer
      ref={ref}
      height={layout.height}
      width={layout.width}
      videoId={youtubeId}
      playbackRate={true}
      onProgress={onProgress}
      initialPlayerParams={{
        loop: true,
        controls: true,
      }}
      play={playing}
      onChangeState={event => {
        if (event === 'ended' && visible) {
          YoutubeIframeRef?.current?.seekTo(0, true);
        }
      }}
      webViewProps={{
        injectedJavaScript: `
          var element = document.getElementsByClassName('container')[0];
          element.style.position = 'unset';
          true;
        `,
      }}
    />
  );
}

export default YouTubeShortItems;
