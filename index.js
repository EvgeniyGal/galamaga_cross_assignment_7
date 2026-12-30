/**
 * @format
 * gesture-handler має імпортуватися першим, інакше жести Drawer / Stack не працюватимуть.
 */

import 'react-native-gesture-handler';
import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => App);
