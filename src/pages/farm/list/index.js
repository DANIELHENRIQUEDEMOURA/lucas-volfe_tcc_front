import * as React from 'react';
import {useEffect, useState} from "react";
import TableComponent from "../../../components/table";
import ApiService from "../../../../service";

export default function FarmListPage (){
    const [data, setData] = useState([]);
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

    useEffect(async ()=>{
        setData(await ApiService.get('farm'));
    }, []);

    console.log(data);

    return <TableComponent
        columns={columns}
        data={[
            { name: "Joe James", company: "Test Corp", city: "Yonkers", state: "NY" },
            { name: "John Walsh", company: "Test Corp", city: "Hartford", state: "CT" },
            { name: "Bob Herm", company: "Test Corp", city: "Tampa", state: "FL" },
            { name: "James Houston", company: "Test Corp", city: "Dallas", state: "TX" },
        ]}
    />
}