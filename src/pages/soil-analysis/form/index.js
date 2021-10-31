import * as React from 'react';
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import {DEFAULT_BUTTON_SET} from "../../../components/form-builder/buttons";
import FormBuilderComponent from "../../../components/form-builder";
import validators from "../../../components/form-builder/validators";

export default function SoilAnalysisFormPage() {
    const formMock = {
        id: 'form',
        name: 'form',
        action: 'save-home',
        fields: [
            {
                name: "grid",
                label: "Grid",
                type: FORM_FIELD_TYPES.AUTOCOMPLETE,
                path: 'plot/search-plot-by-name',
                optionKey: 'identifier',
                validators: {
                    required: validators.required(),
                }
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
        ],
        buttons: DEFAULT_BUTTON_SET
    }

    return <FormBuilderComponent form={formMock} title={'Cadastro de Análise de solo'}/>
}
