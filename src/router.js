import FarmFormPage from "./pages/farm/form";
import HomeIcon from '@material-ui/icons/Home';
import AssessmentIcon from '@material-ui/icons/Assessment';
import FarmListPage from "./pages/farm/list";
import HomePage from "./pages/home";
import ChemicalAnalysisFormPage from "./pages/chemical-analysis/form";
import ChemicalAnalysisListPage from "./pages/chemical-analysis/list";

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
    },
    {
        path: '/form/chemical-analysis',
        text: 'Farm form',
        component: <ChemicalAnalysisFormPage />
    },
    {
        path: '/list/chemical-analysis',
        text: 'Propriedades',
        icon: <AssessmentIcon />,
        component: <ChemicalAnalysisListPage />
    }
]