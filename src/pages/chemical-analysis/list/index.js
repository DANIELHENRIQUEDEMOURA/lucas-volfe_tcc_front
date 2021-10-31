import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent from "../../../components/table";
import ApiService from "../../../service";

export default function ChemicalAnalysisListPage (){
    const [data, setData] = useState([]);
    const columns = [
        {
            name: 'farm',
            label: 'Farm',
        },
        {
            name: 'grid',
            label: 'Grid',
        }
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
