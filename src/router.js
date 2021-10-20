import {
    Home as HomeIcon,
    Spa as SpaIcon,
    Store as StoreIcon,
    Landscape as LandscapeIcon
} from '@material-ui/icons';
import HomePage from "./pages/home";
import FarmFormPage from "./pages/farm/form";
import FarmListPage from "./pages/farm/list";
import PlotFormPage from "./pages/plot/form";
import PlotListPage from "./pages/plot/list";

export const router = [
    {
        path: '/home',
        text: 'Home',
        icon: <HomeIcon />,
        component: <HomePage />
    },
    {
        path: '/form/farm',
        text: 'Cadastrar Propriedade',
        component: <FarmFormPage />
    },
    {
        path: '/list/farm',
        text: 'Propriedades',
        icon: <StoreIcon />,
        component: <FarmListPage />
    },
    {
        path: '/form/plot',
        text: 'Cadastrar Talhão',
        component: <PlotFormPage />
    },
    {
        path: '/list/plot',
        text: 'Talhões',
        icon: <LandscapeIcon />,
        component: <PlotListPage />
    }
]