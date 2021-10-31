import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent from "../../../components/table";
import ApiService from "../../../service";

export default function SoilAnalysisListPage (){
    const [data, setData] = useState([]);
    const columns = [
        {
            name: "grid",
            label: "Grid",
        },
        {
            name: "physical_lab_report",
            label: "Análise Física",
        },
        {
            name: "biological_lab_report",
            label: "Análise Biológica",
        },
        {
            name: "chemical_lab_report",
            label: "Análise Química",
        },
        {
            name: "agricultural_year",
            label: "Ano Agrícola",
        },
        {
            name: "register_date",
            label: "Data de registro",
        }
    ];

    const getData = useCallback(async () => {
        let response = await ApiService.get('soil-analysis/')
        if (response?.status === 200)
            setData(response?.data)
    }, [])

    useEffect(()=>{
        getData();
    }, [getData]);


    return <TableComponent
        columns={columns}
        data={data}
        title={'Análises de solo'}
    />
}
