import { bar_config_hide } from "@/utils/navigationBarConfig";
import HomePage from "./HomePage";
import { Main } from "@/app/ScreensConst";


const MianScreens = [
    {
      name: Main.HomePage,
      component: HomePage,
      options: {
        ...bar_config_hide,
        title: '首页',
      },
    },
]

export default MianScreens;