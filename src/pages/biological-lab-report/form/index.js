import * as React from 'react';
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import {DEFAULT_BUTTON_SET} from "../../../components/form-builder/buttons";
import FormBuilderComponent from "../../../components/form-builder";
import validators from "../../../components/form-builder/validators";

export default function BiologicalLabReportFormPage() {
    const formMock = {
        id: 'form',
        name: 'form',
        action: 'save-home',
        fields: [
            {
                name: 'analysis_date',
                label: "Data de Análise",
                type: FORM_FIELD_TYPES.DATE,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'register_date',
                label: "Data do Registro",
                type: FORM_FIELD_TYPES.DATE,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'name_lab',
                label: "Nome Laboratório",
                type: FORM_FIELD_TYPES.TEXT,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'report_number_lab',
                label: "número de relatório do laboratório",
                validators: {
                    required: validators.required(),
                },
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                name: 'sample_number_lab',
                label: "número da amostra do laboratório",
                validators: {
                    required: validators.required(),
                },
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                name: 'cbm',
                label: "Cbm",
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'beta_glucosidase',
                label: "Beta Glucosidase",
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'ariphosphatase',
                label: "Arifosfatase",
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'acid_phosphatase',
                label: "Fosfatase Ácida",
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'organic_matter',
                label: "Matéria Orgânica",
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
        ],
        buttons: DEFAULT_BUTTON_SET
    }

    return <FormBuilderComponent form={formMock} title={'Cadastro de Análise Biológica'}/>
}
