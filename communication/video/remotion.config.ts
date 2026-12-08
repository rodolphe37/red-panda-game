// Réglages du rendu : MP4 H.264 de bonne qualité, à partir du Chrome déjà installé sur la machine.
import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setCodec('h264');
Config.setCrf(18);
Config.setPixelFormat('yuv420p');
Config.setChromeMode('chrome-for-testing');
Config.setBrowserExecutable('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
Config.setOverwriteOutput(true);
