import FarmFormPage from "./pages/farm/form";
import HomeIcon from '@material-ui/icons/Home';
import AssessmentIcon from '@material-ui/icons/Assessment';
import FarmListPage from "./pages/farm/list";
import HomePage from "./pages/home";
import ChemicalAnalysisFormPage from "./pages/chemical-analysis/form";
import ChemicalAnalysisListPage from "./pages/chemical-analysis/list";
import PlotFormPage from "./pages/plot/form";
import PlotListPage from "./pages/plot/list";
import GridOnIcon from '@material-ui/icons/GridOn';
import ImageAspectRatioIcon from '@material-ui/icons/ImageAspectRatio';
import DashboardIcon from '@material-ui/icons/Dashboard';
import AgriculturalYearFormPage from "./pages/agricultural-year/form";
import DateRangeIcon from '@material-ui/icons/DateRange';
import AgriculturalYearListPage from "./pages/agricultural-year/list";

export const router = [
    {
        path: '/home',
        text: 'Home Page',
        icon: <DashboardIcon />,
        component: <HomePage />
    },

    {
        path: '/form/farm',
        component: <FarmFormPage />
    },
    {
        path: '/list/farm',
        text: 'Propriedade',
        icon: <HomeIcon />,
        component: <FarmListPage />
    },

    {
        path: '/form/plot',
        component: <PlotFormPage />
    },
    {
        path: '/list/plot',
        text: 'Talhão',
        icon: <ImageAspectRatioIcon />,
        component: <PlotListPage />
    },

    {
        path: '/form/agricultural-year',
        component: <AgriculturalYearFormPage />
    },
    {
        path: '/list/agricultural-year',
        text: 'Ano Agrícola',
        icon: <DateRangeIcon />,
        component: <AgriculturalYearListPage />
    },

    {
        path: '/form/chemical-analysis',
        component: <ChemicalAnalysisFormPage />
    },
    {
        path: '/list/chemical-analysis',
        text: 'Aálise Química',
        icon: <AssessmentIcon />,
        component: <ChemicalAnalysisListPage />
    }
]