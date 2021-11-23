import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent from "../../../components/table";
import ApiService from "../../../service";

export default function ChemicalAnalysisListPage (){
    const [data, setData] = useState([]);
    const columns = [
        {name: 'farm', label: 'Farm',
            options: {customBodyRender: (value)=> value?.name}},
        {name: 'grid', label: 'Grid'},
        {name: 'name_lab', label: 'Nome do laboratório'},
        {name: 'register_date', label: 'Data de registro',
            options: {customBodyRender: (value)=> value?.slice(0,10)}},
        {name: 'analysis_date', label: 'Data análise',
            options: {customBodyRender: (value)=> value?.slice(0,10)}},
        // {name: 'number_lab', label: 'Número laboratório'}, redundante esse aqui ele é o mesmo que o de baixo
        {name: 'report_number_lab', label: "número de relatório do laboratório"},
        {name: 'sample_number_lab', label: "número da amostra do laboratório"},
    ];

    const getData = useCallback(async () => {
        let response = await ApiService.get('chemical-lab-report/')
        if (response?.status === 200)
            setData(response?.data)
    }, [])

    useEffect(()=>{
        getData();
    }, [getData]);


    return <TableComponent
        columns={columns}
        data={data}
        title={'Análises Química'}
    />
}
