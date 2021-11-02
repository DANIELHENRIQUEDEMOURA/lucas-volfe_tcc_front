import React, {useCallback, useEffect, useState} from 'react';
import {useHistory, useLocation} from "react-router-dom";
import {
    Box
} from '@material-ui/core';

import ApiService from "../../../service";
import CardNpkInfo from "./npk";
import CardIqsInfo from "./iqs";
import CardSoilClassInfo from "./soilclass";
import RecommendationPage from "../index"

export function useQuery() {
    return new URLSearchParams(useLocation().search);
}

export default function RecommendationReportPage () {
    const [dataToShow, setDataToShow] = useState({"npk": {}, "iqs":{}, "soil_class":{}});

    let history = useHistory();
    let query = useQuery();
    const path = history?.location?.pathname.slice(8);
    const objectId = query.get('id');

    // const getDataToShow = useCallback(async (id) => {
    //     const response = await ApiService.get(`${path}/${id}/`);
    //     if (response.status !== 200)
    //         setDataToShow(response.data);
    // },[])

    // useEffect(()=>{
    //     if (objectId)
    //         getDataToShow(objectId);
    // }, [getDataToShow]);
    
    return (<RecommendationPage/>)
}