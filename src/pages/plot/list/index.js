import * as React from 'react';
import {useEffect, useState} from "react";
import TableComponent from "../../../components/table";
import ApiService from "../../../service";

export default function PlotListPage (){
    const [data, setData] = useState([]);
    const columns = [
        {
            name: "name",
            label: "Nome",
            options: {
                filter: true,
                sort: true,
            }
        }
    ];

    useEffect(async ()=>{
        // setData(await ApiService.get('plot'));
    }, []);

    return <TableComponent
        columns={columns}
        data={[
            { name: "Joe James"},
            { name: "John Walsh"},
            { name: "Bob Herm"},
            { name: "James Houston"},
        ]}
    />
}