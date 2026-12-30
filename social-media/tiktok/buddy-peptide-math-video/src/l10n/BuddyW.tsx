import React from 'react';
import {Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// White gloves and white sneakers (brand rule). Same motion as the original Buddy component.
export const BuddyW: React.FC<{size?: number}> = ({size = 480}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 10, stiffness: 150}});
  const cycle = (frame % 24) / 24;
  const hop = Math.sin(cycle * Math.PI) * 34;
  const squash = 1 + Math.sin(cycle * Math.PI * 2) * 0.05;
  const sway = Math.sin(frame / 26) * 5;
  const tilt = Math.sin(frame / 19) * 3.5;
  return (
    <Img
      src={staticFile('buddy-whitegear.png')}
      style={{
        height: size * 0.98,
        transformOrigin: '50% 100%',
        transform: `scale(${s}) translateX(${sway * 6}px) translateY(${-hop}px) rotate(${tilt}deg) scaleX(${2 - squash}) scaleY(${squash})`,
      }}
    />
  );
};
