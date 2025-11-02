import { Text, View } from 'react-native';
import { useRoute } from '@react-navigation/core';
import Project from '../assets/ts/models/project/Project';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useLayoutEffect, useState } from 'react';
import { z } from 'zod';
import Button from '../components/ui/Button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import TextField from '../components/ui/TextField';
import DateTimePicker from '../components/ui/DateTimePicker';
import Pagination from '../assets/ts/models/Pagination';
import ProjectPagination from '../assets/ts/models/project/ProjectPagination';
import { fetchSyncData } from '../composables/useFetchedData';
import { createProjectApi, updateProjectApi } from '../assets/ts/api/ProjectApis';

type Props = {
  id?: any;
  project?: Project | null;
  pagination: Pagination;
  onPaginate?: (pagination?: ProjectPagination) => void;
  onSuccessSnackMessage?: (message: string) => void;
  onErrorSnackMessage?: (message: string) => void;
};

type ServerErrors = {
  [key: string]: string[];
};

export default () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { id, project, pagination, onPaginate, onSuccessSnackMessage, onErrorSnackMessage } =
    route.params as Props;

  const schema = z.object({
    name: z.string().min(3, 'Project name must have at least 3 characters'),
    due_date: z.date().refine(
      (val) => {
        return val.getTime() > Date.now();
      },
      {
        message: 'Date must be in the future.',
      }
    ),
    description: z.string().min(3, 'Project description must have at least 3 characters'),
  });

  type FormData = z.infer<typeof schema>;

  const {
    control,
    setValue,
    trigger,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      due_date: new Date(),
      description: '',
    },
  });

  const [isCreateLoading, setCreateLoading] = useState(false);
  const [isEditLoading, setEditLoading] = useState(false);
  const [serverErrors, setServerErrors] = useState<ServerErrors>({});

  useLayoutEffect(() => {
    navigation.setOptions({
      title: project ? 'Edit Project' : 'New Project',
      headerRight: () => (
        <View className="flex-row">
          {project ? (
            <Button loading={isEditLoading} onClick={handleSubmit(updateProject)}>
              <Text className="text-xl">Save</Text>
            </Button>
          ) : (
            <Button loading={isCreateLoading} onClick={handleSubmit(createProject)}>
              <Text className="text-xl">Create</Text>
            </Button>
          )}
        </View>
      ),
    });
  }, [navigation, project]);

  async function createProject(formData: FormData) {
    const formatedFormData = {
      name: formData.name,
      description: formData.description,
      due_date: formData.due_date.toISOString().slice(0, 19).replace('T', ' '),
    };

    fetchSyncData(
      createProjectApi(formatedFormData, {
        per_page: pagination.getPerPage(),
        page: pagination.getCurrentPage(),
      })
    )
      .onStart(() => setCreateLoading(true))
      .onValidationErrors((errors: ServerErrors) => setServerErrors(errors))
      .onSuccess((projectPagination: ProjectPagination, message: string) => {
        onPaginate && onPaginate(projectPagination);
        onSuccessSnackMessage && onSuccessSnackMessage(message);
        navigation.goBack();
      }, ProjectPagination)
      .onFailure((message: string) => onErrorSnackMessage && onErrorSnackMessage(message))
      .onFinished(() => setCreateLoading(false));
  }

  async function updateProject(formData: FormData) {
    const projectId = project instanceof Project ? project.getId() : null;
    if (!projectId) {
      return;
    }

    const formatedFormData = {
      name: formData.name,
      description: formData.description,
      due_date: formData.due_date.toISOString().slice(0, 19).replace('T', ' '),
    };

    fetchSyncData(
      updateProjectApi(projectId, formatedFormData, {
        per_page: pagination.getPerPage(),
        page: pagination.getCurrentPage(),
      })
    )
      .onStart(() => setEditLoading(true))
      .onValidationErrors((errors: ServerErrors) => {
        setServerErrors(errors);
      })
      .onSuccess((projectPagination: ProjectPagination, message: string) => {
        onPaginate && onPaginate(projectPagination);
        onSuccessSnackMessage && onSuccessSnackMessage(message);
        navigation.goBack();
      }, ProjectPagination)
      .onFailure((message: string) => onErrorSnackMessage && onErrorSnackMessage(message))
      .onFinished(() => setEditLoading(false));
  }

  useEffect(() => {
    reset();

    if (!project) {
      return;
    }

    setValue('name', project.getName());
    setValue('due_date', new Date(project.getDueDate()));
    setValue('description', project.getDescription());
  }, [project]);

  return (
    <View className="grow bg-white p-4">
      <TextField
        id="project_name"
        name="name"
        label="Name"
        control={control}
        placeholder="Enter the project name"
        errorMessages={[errors.name?.message]}
      />
      <DateTimePicker
        control={control}
        id="project_due_date"
        name="due_date"
        label="Due Date"
        placeholder={new Date().toDateString()}
        errorMessages={[errors.due_date?.message ?? serverErrors?.due_date?.[0]]}
      />
      <TextField
        id="project_description"
        name="description"
        multiline={true}
        numberOfLines={3}
        label="Description"
        control={control}
        placeholder="Describe the project"
        errorMessages={[errors.description?.message]}
      />
    </View>
  );
};
