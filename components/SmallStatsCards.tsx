import SmallStatCard from "./overview/SmallStatCard";
import {useEffect, useState} from "react";
import ApiResponse from "../assets/ts/models/ApiResponse";
import {fetchSyncData} from "../composables/useFetchedData";
import {last7DaysTasksCountApi, last7DaysTasksDoneCountApi, projectsCountApi} from "../assets/ts/api/OverviewApis";
import {View} from "react-native";

export default function SmallStatsCards() {

    const [projectCountLoading, setProjectCountLoading] = useState<boolean>(false);
    const [projectCount, setProjectCount] = useState(0);

    const [last7DaysTasksCountLoading, setLast7DaysTasksCountLoading] = useState<boolean>(false);
    const [last7DaysTasks, setLast7DaysTasksCount] = useState(0);

    const [last7DaysTasksDoneCountLoading, setLast7DaysTasksDoneCountLoading] = useState<boolean>(false);
    const [last7DaysTasksDone, setLast7DaysTasksDoneCount] = useState(0);

    function getProjectsCount() {
        fetchSyncData(projectsCountApi())
            .onStart(() => setProjectCountLoading(true))
            .onSuccess((response: ApiResponse) => setProjectCount(response.getData()))
            .onFinished(() => setProjectCountLoading(false))
    }

    function getLast7DaysTasksCount() {
        fetchSyncData(last7DaysTasksCountApi())
            .onStart(() => setLast7DaysTasksCountLoading(true))
            .onSuccess((response: ApiResponse) => setLast7DaysTasksCount(response.getData()))
            .onFinished(() => setLast7DaysTasksCountLoading(false))
    }

    function getLast7DaysTasksDoneCount() {
        fetchSyncData(last7DaysTasksDoneCountApi())
            .onStart(() => setLast7DaysTasksDoneCountLoading(true))
            .onSuccess((response: ApiResponse) => setLast7DaysTasksDoneCount(response.getData()))
            .onFinished(() => setLast7DaysTasksDoneCountLoading(false))
    }

    useEffect(() => {
        getProjectsCount()
        getLast7DaysTasksCount()
        getLast7DaysTasksDoneCount()
    }, [])

    return <View className="gap-4 w-full">
        <SmallStatCard text="Projects" value={projectCount} loading={projectCountLoading} time="All Time"
                       icon="folder"/>
        <SmallStatCard text="Tasks" value={last7DaysTasks} loading={last7DaysTasksCountLoading} time="Last 7 Days"
                       icon="document"/>
        <SmallStatCard className="grow basis-[200px]" text="Done Tasks" value={last7DaysTasksDone}
                       loading={last7DaysTasksDoneCountLoading} time="Last 7 Days" icon="document-attach"/>
    </View>
}