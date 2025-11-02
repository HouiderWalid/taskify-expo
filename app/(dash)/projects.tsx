import { Alert, FlatList, Pressable, Text, View } from 'react-native';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Pagination from '../../assets/ts/models/Pagination';
import Project from '../../assets/ts/models/project/Project';
import ProjectPagination from '../../assets/ts/models/project/ProjectPagination';
import { deleteProjectApi, filteredProjectsApi } from '../../assets/ts/api/ProjectApis';
import { fetchSyncData } from '../../composables/useFetchedData';
import ProjectItem from '../../components/projects/ProjectItem';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Button from '../../components/ui/Button';
import FormAlertMessage from '../../components/FormAlertMessage';

export default () => {
  const [alertStatus, setAlertStatus] = useState<'warning' | 'success' | 'error'>('success');
  const [alertMessage, setAlertMessage] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [isListLoading, setIsListLoading] = useState(false);
  const [pagination, setPagination] = useState<Pagination>(
    new Pagination({
      [Pagination.getPerPageAttributeName()]: 5,
      [Pagination.getCurrentPageAttributeName()]: 1,
    })
  );
  const items = useMemo(() => pagination.getData(), [pagination]);
  const onEndReachedCalledDuringMomentum = useRef(true);

  function getFilteredProjects(projectPagination?: ProjectPagination, newPagination = true) {
    if (projectPagination) {
      setPagination(projectPagination);
      return;
    }

    fetchSyncData(
      filteredProjectsApi({
        per_page: pagination.getPerPage(),
        page: pagination.getCurrentPage(),
      })
    )
      .onStart(() => setIsListLoading(true))
      .onSuccess((projectPagination: ProjectPagination) => {
        if (!newPagination) {
          projectPagination.unshiftData(pagination.getData());
        }

        setPagination(projectPagination);
      }, ProjectPagination)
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
    getFilteredProjects();
  }, []);

  const navigation = useNavigation();

  function startSaveModal() {
    navigation.navigate({
      name: 'project_form_modal',
      params: {
        project: selectedProject,
        pagination,
        onPaginate: getFilteredProjects,
        onSuccessSnackMessage: setSnackSuccessMessage,
        onErrorSnackMessage: setSnackErrorMessage,
      },
    } as never);
  }

  function startCreateModal() {
    navigation.navigate({
      name: 'project_form_modal',
      params: {
        pagination,
        onPaginate: getFilteredProjects,
        onSuccessSnackMessage: setSnackSuccessMessage,
        onErrorSnackMessage: setSnackErrorMessage,
      },
    } as never);
  }

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () =>
        selectedProject ? (
          <View className="me-3 flex-row">
            <Button icon="pencil" loading={deleteLoading} onClick={() => startSaveModal()} />
            <Button icon="trash" onClick={showDeleteConfirmDialog} />
          </View>
        ) : null,
    });
  }, [navigation, selectedProject]);

  function deleteProject() {
    const projectId = selectedProject instanceof Project ? selectedProject.getId() : null;

    if (!projectId) {
      return;
    }

    fetchSyncData(
      deleteProjectApi(projectId, {
        per_page: pagination.getPerPage(),
        page: pagination.getCurrentPage(),
      })
    )
      .onStart(() => setDeleteLoading(true))
      .onSuccess((projectPagination: ProjectPagination, message: string) => {
        getFilteredProjects(projectPagination);
        setSnackSuccessMessage(message);
        setSelectedProject(null);
      }, ProjectPagination)
      .onFailure((message: any) => {
        setAlertStatus('error');
        setAlertMessage(message);
      })
      .onFinished(() => setDeleteLoading(false));
  }

  const showDeleteConfirmDialog = () => {
    Alert.alert('Delete Project', 'Are you sure you want to delete this project?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        onPress: deleteProject,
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
            selectedProject &&
            selectedProject.getId() === (item instanceof Project ? item.getId() : null);
          return (
            <Pressable
              className={`active:bg-primary-200 ${isSelected ? 'bg-primary-200' : 'bg-white'} mb-3 rounded-lg`}
              onLongPress={() => setSelectedProject(item)}
              onPress={() => setSelectedProject(null)}>
              <ProjectItem project={item} />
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
            getFilteredProjects(undefined, false);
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
