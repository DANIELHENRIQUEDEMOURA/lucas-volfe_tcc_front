import React, {useState} from 'react';
import { makeStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import IconButton from '@material-ui/core/IconButton';
import MUIDataTable from "mui-datatables";
import AddIcon from "@material-ui/icons/Add";

import {Link, useLocation} from "react-router-dom";
const columns = [
    {
        name: "name",
        label: "Name",
        options: {
            filter: true,
            sort: true,
        }
    },
    {
        name: "company",
        label: "Company",
        options: {
            filter: true,
            sort: false,
        }
    },
    {
        name: "city",
        label: "City",
        options: {
            filter: true,
            sort: false,
        }
    },
    {
        name: "state",
        label: "State",
        options: {
            filter: true,
            sort: false,
        }
    },
];

const data = [
    { name: "Joe James", company: "Test Corp", city: "Yonkers", state: "NY" },
    { name: "John Walsh", company: "Test Corp", city: "Hartford", state: "CT" },
    { name: "Bob Herm", company: "Test Corp", city: "Tampa", state: "FL" },
    { name: "James Houston", company: "Test Corp", city: "Dallas", state: "TX" },
];

const TableComponent = () => {
    const classes = useStyles();
    const [auth, setAuth] = useState(true);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const location = useLocation();
    const rowsSelected = useState([]);

    let optionsDefalut = {
        ...optionsLanguage,
        rowsSelected,
        selectableRowsOnClick: true
    }

    const handleChange = (event) => {
        setAuth(event.target.checked);
    };

    const handleMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <div className={classes.root}>
            <AppBar position="relative">
                <Toolbar className={classes.appBar}>
                    <IconButton color="inherit" component={Link} to={location.pathname.replace('list', 'form')}>
                        <AddIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>
            <MUIDataTable
                title={"Employee List"}
                data={data}
                columns={columns}
                options={optionsDefalut}
            />
        </div>
    );
}


const useStyles = makeStyles((theme) => ({
    appBar: {
        display: 'flex',
        justifyContent: 'flex-end'
    }

}));


const optionsLanguage = {
    filterType: 'checkbox',
    print: false,
    download: false,
    textLabels: {
        body: {
            noMatch: "Desculpe, nenhum registro correspondente encontrado",
            toolTip: "Ordenar",
            columnHeaderTooltip: column => `Ordenar por ${column.label}`
        },
        pagination: {
            next: "Próxima página",
            previous: "Página anterior",
            rowsPerPage: "Linhas por página:",
            displayRows: "de",
        },
        toolbar: {
            search: "Buscar",
            downloadCsv: "Download CSV",
            print: "Imprimir",
            viewColumns: "Colunas",
            filterTable: "Filtros",
        },
        filter: {
            all: "Tudo",
            title: "FILTROS",
            reset: "RESET",
        },
        viewColumns: {
            title: "Mostrar Colunas",
            titleAria: "Mostrar/Esconder Columna",
        },
        selectedRows: {
            text: "Linha(s) selecionada",
            delete: "Deletar",
            deleteAria: "Deletar linhas selecionadas",
        },
    }
};

export default TableComponent