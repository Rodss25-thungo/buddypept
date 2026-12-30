import React from 'react';
import {registerRoot} from 'remotion';
import {P01Root} from './p01';
import {ReelsRoot} from './reels';
import {CarouselRoot} from './carousels';
registerRoot(() => React.createElement(React.Fragment, null, React.createElement(P01Root), React.createElement(ReelsRoot), React.createElement(CarouselRoot)));
