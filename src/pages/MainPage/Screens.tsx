import { bar_config_hide } from "@/utils/navigationBarConfig";
import HomePage from "./HomePage";
import { Main } from "@/app/ScreensConst";
import H5 from "./H5";


const MianScreens = [
    {
      name: Main.HomePage,
      component: HomePage,
      options: {
        ...bar_config_hide,
        title: '首页',
      },
    },
    {
      name: Main.H5,
      component: H5,
      options: {
        title: 'H5',
      },
    },
]

export default MianScreens;