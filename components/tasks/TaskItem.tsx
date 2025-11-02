import Task from "../../assets/ts/models/task/Task";
import {useMemo} from "react";
import User from "../../assets/ts/models/User";
import Project from "../../assets/ts/models/project/Project";
import Chip from "./Chip";
import {Text, View} from "react-native";
import {startCase} from "lodash-es";

type Props = {
    task: Task,
    onEdit?: (project: Task) => void,
    onDelete?: (project: Task) => void,
}

export default function TaskItem(props: Props) {

    const name = useMemo(() => props.task.getTitle(), [props.task]);
    const description = useMemo(() => props.task.getDescription(), [props.task]);
    const dueDate = useMemo(() => props.task.getDueDate(), [props.task]);
    const assignedToUser = useMemo(() => props.task.getAssignedToUser(), [props.task]);
    const assignedToUserFullName = useMemo(() => assignedToUser instanceof User ? assignedToUser.getFullName() : null, [props.task]);
    const assignedToUserNameLetters = useMemo(() => String(assignedToUserFullName).split(' ').map(name => String(name).charAt(0).toUpperCase()).join(''), [props.task]);
    const project = useMemo(() => props.task.getProject(), [props.task]);
    const projectName = useMemo(() => project instanceof Project ? project.getName() : null, [props.task]);
    const taskPriority = useMemo(() => props.task.getPriority(), [props.task]);
    const taskStatus = useMemo(() => props.task.getStatus(), [props.task]);

    const priorityColor = useMemo(() => {

        switch (taskPriority) {
            case Task.LOW_PRIORITY:
                return 'bg-green-500';
            case Task.MEDIUM_PRIORITY:
                return 'bg-yellow-500';
            case Task.HIGH_PRIORITY:
                return 'bg-red-500';
        }

    }, [props.task]);

    const statusColor = useMemo(() => {

        switch (taskStatus) {
            case Task.DONE_STATUS:
                return 'bg-green-500';
            case Task.IN_PROGRESS_STATUS:
                return 'bg-blue-500';
            case Task.TODO_STATUS:
                return 'bg-yellow-500';
        }

    }, [props.task]);

    return <View
        className="flex flex-col gap-8 p-4 border hover:shadow-xl shadow-sm rounded-xl border-gray-200">
        <View className="flex justify-between">
            <View className="flex flex-col gap-4">
                <View className="flex gap-4 items-center">
                    <Text className="text-2xl text-center font-bold">{name}</Text>
                    <View className="flex-row items-center gap-2">
{/*                        <View className="flex items-center gap-2">
                            <Text
                                className="rounded-full flex justify-center text-xs items-center bg-primary-800 text-white h-7 w-7">
                                {assignedToUserNameLetters}
                            </Text>
                            <Text>{assignedToUserFullName}</Text>
                        </View>*/}
                        <Chip bgColor={statusColor}>{startCase(taskStatus)}</Chip>
                        <Chip bgColor={priorityColor}>{startCase(taskPriority)}</Chip>
                    </View>

                </View>
                <Text className="text-gray-500">{description}</Text>
            </View>
        </View>
        <View className="flex text-sm flex-row justify-between gap-8">

            <View className="flex items-center gap-2">
                <Text className="text-gray-500">Project</Text>
                <Text>{projectName}</Text>
            </View>
            <View className="flex items-center gap-2">
                <Text className="text-gray-500">Due Date</Text>
                <Text>{dueDate}</Text>
            </View>
        </View>
    </View>
}