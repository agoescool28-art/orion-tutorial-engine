import React from 'react';
import {Composition} from 'remotion';
import {ORIONTutorialDemo} from './TutorialComposition';
export const RemotionRoot: React.FC = () => <Composition id="ORIONTutorialDemo" component={ORIONTutorialDemo} durationInFrames={720} fps={30} width={1080} height={1920} />;
