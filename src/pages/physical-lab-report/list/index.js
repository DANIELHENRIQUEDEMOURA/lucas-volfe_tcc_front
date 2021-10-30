import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent, {DateColumn} from "../../../components/table";
import ApiService from "../../../service";

export default function PhysicalLabReportListPage (){
    const [data, setData] = useState([]);
    const columns = [
        // {
        //     name: "analysis_date",
        //     label: "Data análise",
        //     options: {customBodyRender: DateColumn},
        // },
        // {
        //     name: "register_date",
        //     label: "Data de registo",
        //     options: {customBodyRender: DateColumn},
        // },
        {
            name: "name_lab",
            label: "Laboratório",
        },
        {
            name: "report_number_lab",
            label: "número de relatório do laboratório",
        },
        {
            name: "sample_number_lab",
            label: "número da amostra do laboratório",
        },
        {
            name: "sand",
            label: "Areia",
        },
        {
            name: "clay",
            label: "Argila",
        },
        {
            name: "silt",
            label: "Lodo",
        }
    ];

    const getData = useCallback(async () => {
        let response = await ApiService.get('physical-lab-report/')
        if (response?.status === 200)
            setData(response?.data)
    }, [])

    useEffect(()=>{
        getData();
    }, [getData]);


    return <TableComponent
        columns={columns}
        data={data}
        title={'Laudo laboratório físico'}
    />
}
