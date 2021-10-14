import FarmFormPage from "./pages/farm/form";
import HomeIcon from '@material-ui/icons/Home';
import FarmListPage from "./pages/farm/list";
import HomePage from "./pages/home";

export const router = [
    {
        path: '/home',
        text: 'Home Page',
        icon: <HomeIcon />,
        component: <HomePage />
    },
    {
        path: '/form/farm',
        text: 'Farm form',
        component: <FarmFormPage />
    },
    {
        path: '/list/farm',
        text: 'Propriedades',
        icon: <HomeIcon />,
        component: <FarmListPage />
    }
]