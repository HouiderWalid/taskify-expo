import {Alert, FlatList, Pressable, Text, View} from 'react-native';
import {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import Task from '../../assets/ts/models/task/Task';
import Pagination from '../../assets/ts/models/Pagination';
import TaskPagination from '../../assets/ts/models/task/TaskPagination';
import { fetchSyncData } from '../../composables/useFetchedData';
import {deleteTaskApi, filteredTasksApi} from '../../assets/ts/api/TaskApis';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Button from "../../components/ui/Button";
import FormAlertMessage from "../../components/FormAlertMessage";
import TaskItem from "../../components/tasks/TaskItem";

export default () => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isListLoading, setIsListLoading] = useState(false);
  const [alertStatus, setAlertStatus] = useState<'warning' | 'success' | 'error'>('success');
  const [alertMessage, setAlertMessage] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [pagination, setPagination] = useState<Pagination>(
    new Pagination({
      [Pagination.getPerPageAttributeName()]: 5,
      [Pagination.getCurrentPageAttributeName()]: 1,
    })
  );
  const items = useMemo(() => pagination.getData(), [pagination]);
  const onEndReachedCalledDuringMomentum = useRef(true);

  function getFilteredTasks(taskPagination?: TaskPagination, newPagination = true) {
    if (taskPagination) {
      setPagination(taskPagination);
      return;
    }

    fetchSyncData(
      filteredTasksApi({
        per_page: pagination.getPerPage(),
        page: pagination.getCurrentPage(),
      })
    )
      .onStart(() => setIsListLoading(true))
      .onSuccess((taskPagination: TaskPagination) => {
        if (!newPagination) {
          taskPagination.unshiftData(pagination.getData());
        }

        setPagination(taskPagination);
      }, TaskPagination)
      .onFinished(() => setIsListLoading(false));
  }

  function setSnackSuccessMessage(message: string) {
    setAlertStatus('success');
    setAlertMessage(message);
  }

  function setSnackErrorMessage(message: string) {
    setAlertStatus('error');
    setAlertMessage(message);
  }

  useEffect(() => {
    getFilteredTasks();
  }, []);

  const navigation = useNavigation();

  function startSaveModal() {
    navigation.navigate({
      name: 'task_form_modal',
      params: {
        task: selectedTask,
        pagination,
        onPaginate: getFilteredTasks,
        onSuccessSnackMessage: setSnackSuccessMessage,
        onErrorSnackMessage: setSnackErrorMessage,
      },
    } as never);
  }

  function startCreateModal() {
    navigation.navigate({
      name: 'task_form_modal',
      params: {
        pagination,
        onPaginate: getFilteredTasks,
        onSuccessSnackMessage: setSnackSuccessMessage,
        onErrorSnackMessage: setSnackErrorMessage,
      },
    } as never);
  }

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () =>
          selectedTask ? (
              <View className="me-3 flex-row">
                <Button icon="pencil" loading={deleteLoading} onClick={() => startSaveModal()} />
                <Button icon="trash" onClick={showDeleteConfirmDialog} />
              </View>
          ) : null,
    });
  }, [navigation, selectedTask]);

  function deleteTask() {

    const taskId = selectedTask instanceof Task ? selectedTask.getId() : null

    if (!taskId) {
      return
    }

    fetchSyncData(deleteTaskApi(taskId, {
      per_page: pagination.getPerPage(),
      page: pagination.getCurrentPage()
    }))
        .onStart(() => setDeleteLoading(true))
        .onSuccess((taskPagination: TaskPagination, message: string) => {
          getFilteredTasks(taskPagination)
          setSnackSuccessMessage(message)
          setSelectedTask(null);
        }, TaskPagination)
        .onFailure((message: any) => {
          setAlertStatus('error')
          setAlertMessage(message)
        })
        .onFinished(() => setDeleteLoading(false))
  }

  const showDeleteConfirmDialog = () => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        onPress: deleteTask,
        style: 'destructive',
      },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center' }} edges={['bottom']}>
      <FlatList
        style={{ padding: 10, flex: 1, gap: 10 }}
        keyExtractor={(_, index) => String(index)}
        data={items}
        renderItem={({ item }) => {
          const isSelected =
            selectedTask &&
            selectedTask.getId() === (item instanceof Task ? item.getId() : null);
          return (
            <Pressable
              className={`active:bg-primary-200 ${isSelected ? 'bg-primary-200' : 'bg-white'} mb-3 rounded-lg`}
              onLongPress={() => setSelectedTask(item)}
              onPress={() => setSelectedTask(null)}>
              <TaskItem task={item} />
            </Pressable>
          );
        }}
        onMomentumScrollBegin={() => {
          onEndReachedCalledDuringMomentum.current = false;
        }}
        onEndReachedThreshold={0}
        ListFooterComponent={() => <View className="h-20" />}
        onEndReached={() => {
          if (!onEndReachedCalledDuringMomentum.current && !isListLoading) {
            pagination.incrementPage();
            getFilteredTasks(undefined, false);
          }
        }}
      />
      <Button
          icon="add"
          className="absolute end-6 bottom-[60] mt-4 text-xl"
          variant="filled"
          type="submit"
          onClick={startCreateModal}>
        <Text className="text-2xl text-white">Create</Text>
      </Button>
      <FormAlertMessage
          type={alertStatus}
          message={alertMessage}
          absolute={true}
          timeout={5000}
          open={!!alertMessage}
          onCloseAction={() => setAlertMessage('')}
      />
    </SafeAreaView>
  );
};
