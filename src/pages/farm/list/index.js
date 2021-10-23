import * as React from 'react';
import {useCallback, useEffect, useState} from "react";
import TableComponent from "../../../components/table";
import ApiService from "../../../service";

export default function FarmListPage (){
    const [data, setData] = useState([]);
    const columns = [
        {
            name: "name",
            label: "Nome",
            options: {
                filter: true,
                sort: true,
            }
        },
        {
            name: "city",
            label: "Cidade",
            options: {
                filter: true,
                sort: false,
            }
        }
    ];

    const getData = useCallback(async () => {
        let response = await ApiService.get('farm/')
        if (response?.status === 200)
            setData(response?.data)
    }, [])

    useEffect(()=>{
        getData();
    }, [getData]);


    return <TableComponent
        columns={columns}
        data={data}
    />
}