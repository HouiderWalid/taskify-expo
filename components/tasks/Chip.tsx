import React from "react";
import clsx from "clsx";
import {Text} from "react-native";

type Props = {
    bgColor?: string;
    color?: string;
    children?: React.ReactNode;
}

export default function Chip(
    {
        bgColor = 'bg-gray-500',
        color = 'text-white',
        children
    }:Props
) {

    return <Text className={clsx("rounded-xl grow-0 py-1 px-3 text-xs", bgColor, color)}>
        {children}
    </Text>
}