import Project from "../../assets/ts/models/project/Project";
import {useMemo} from "react";
import ProgressBar from "../ProgressBar";
import {Text, View} from "react-native";

type Props = {
    project: Project,
    onClick?: (project: Project) => void,
}

export default function ProjectItem(props: Props) {

    const name = useMemo(() => props.project.getName(), [props.project]);
    const description = useMemo(() => props.project.getDescription(), [props.project]);
    const dueDate = useMemo(() => props.project.getDueDate(), [props.project]);
    const tasksCount = useMemo(() => props.project.getTasksCount(), [props.project]);
    const tasksDoneCount = useMemo(() => props.project.getTasksDoneCount(), [props.project]);
    const progress = useMemo(() => Number(tasksCount > 0 ? tasksDoneCount * 100 / tasksCount : 100).toFixed(2), [props.project])
    const teamMembers = useMemo(() => props.project.getTasksAssignedMembersCount(), [props.project]);

    return <View id={'project-card-' + props.project.getId()}
        className="flex flex-col gap-8 p-4 border hover:shadow-xl shadow-sm rounded-xl border-gray-200">
        <View className="flex justify-between">
            <View className="flex flex-col gap-4">
                <View className="flex gap-2 items-center">
                    <Text id={'project-card-name-' + props.project.getId()} className="text-2xl font-bold">{name}</Text>
                </View>
                <Text id={'project-card-description-' + props.project.getId()}
                      className="text-gray-500">{description}</Text>
            </View>
        </View>
        <View className="flex flex-col gap-4">
            <ProgressBar value={progress} title="Progress"/>
            <View className="flex flex-row justify-between text-sm gap-8">
                <View className="flex gap-2">
                    <Text className="text-gray-500">Team</Text>
                    <Text>{teamMembers}</Text>
                </View>
                <View className="flex gap-2">
                    <Text className="text-gray-600">Due Date</Text>
                    <Text>{dueDate}</Text>
                </View>
            </View>
        </View>
    </View>
}