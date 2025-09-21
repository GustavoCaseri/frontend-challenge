import styled from "styled-components";
import { SeachIcon } from "./seach-icon";
import { InputHTMLAttributes } from "react";

export const PrimaryInput = styled.input `
    width: 352px;
    border-radius: 8px;
    border: none;
    padding: 16px 16px;

    background-color: var(--bg-secundary);

    font-family: inherit;
    font-weight: 400;
    font-size: 14px;
    line-height: 22px;
    color: var(--text-dark);
    `

const InputContainer = styled.div`
    position: relative;
    width: 353px;

    svg{
        position: absolute;
        right: 20px;
        top: 50%;
        transform: translateY(-50%);
    }

`
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}


export function PrimaryInputWSeachIcon(props: InputProps){
    return(
        <InputContainer>
            <PrimaryInput {...props}/>
            <SeachIcon/>
        </InputContainer>
    )
}