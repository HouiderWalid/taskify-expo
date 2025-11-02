import { Text, View } from 'react-native';
import { useRoute } from '@react-navigation/core';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useLayoutEffect, useState } from 'react';
import { z } from 'zod';
import Button from '../components/ui/Button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import TextField from '../components/ui/TextField';
import DateTimePicker from '../components/ui/DateTimePicker';
import Pagination from '../assets/ts/models/Pagination';
import { fetchSyncData } from '../composables/useFetchedData';
import {
  createTaskApi,
  formMembersApi,
  formProjectsApi,
  updateTaskApi,
} from '../assets/ts/api/TaskApis';
import Task from '../assets/ts/models/task/Task';
import TaskPagination from '../assets/ts/models/task/TaskPagination';
import ProjectCollection from '../assets/ts/models/project/ProjectCollection';
import UserCollection from '../assets/ts/models/user/UserCollection';
import Autocomplete from '../components/ui/Autocomplete';
import Project from '../assets/ts/models/project/Project';
import User from '../assets/ts/models/User';
import { startCase } from 'lodash-es';
import RadioGroup from "../components/ui/radio/RadioGroup";

type Props = {
  id?: any;
  task?: Task | null;
  pagination: Pagination;
  onPaginate?: (pagination?: TaskPagination) => void;
  onSuccessSnackMessage?: (message: string) => void;
  onErrorSnackMessage?: (message: string) => void;
};

type ServerErrors = {
  [key: string]: string[];
};

export default () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { id, task, pagination, onPaginate, onSuccessSnackMessage, onErrorSnackMessage } =
    route.params as Props;

  const priorities = [
    { value: Task.LOW_PRIORITY, text: startCase(Task.LOW_PRIORITY) },
    { value: Task.MEDIUM_PRIORITY, text: startCase(Task.MEDIUM_PRIORITY) },
    { value: Task.HIGH_PRIORITY, text: startCase(Task.HIGH_PRIORITY) }
  ];

  const schema = z.object({
    project_id: z.number(),
    member_id: z.number(),
    title: z.string().min(3, 'Task title must have at least 3 characters'),
    priority: z.string(),
    due_date: z.date().refine(
      (val) => {
        return val.getTime() > Date.now();
      },
      {
        message: 'Date must be in the future.',
      }
    ),
    description: z.string().min(3, 'Task description must have at least 3 characters'),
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
      project_id: undefined,
      member_id: undefined,
      priority: Task.MEDIUM_PRIORITY,
      title: '',
      due_date: new Date(),
      description: '',
    },
  });

  const [isCreateLoading, setCreateLoading] = useState(false);
  const [isEditLoading, setEditLoading] = useState(false);
  const [serverErrors, setServerErrors] = useState<ServerErrors>({});
  const [projects, setProjects] = useState<ProjectCollection>([]);
  const [members, setMembers] = useState<UserCollection>([]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: task ? 'Edit Task' : 'New Task',
      headerRight: () => (
        <View className="flex-row">
          {task ? (
            <Button loading={isEditLoading} onClick={handleSubmit(updateTask)}>
              <Text className="text-xl">Save</Text>
            </Button>
          ) : (
            <Button loading={isCreateLoading} onClick={handleSubmit(createTask)}>
              <Text className="text-xl">Create</Text>
            </Button>
          )}
        </View>
      ),
    });
  }, [navigation, task]);

  async function createTask(formData: FormData) {
    const formatedFormData = {
      project_id: formData.project_id,
      member_id: formData.member_id,
      priority: formData.priority,
      title: formData.title,
      description: formData.description,
      due_date: formData.due_date.toISOString().slice(0, 19).replace('T', ' '),
    };

    fetchSyncData(
      createTaskApi(formatedFormData, {
        per_page: pagination.getPerPage(),
        page: pagination.getCurrentPage(),
      })
    )
      .onStart(() => setCreateLoading(true))
      .onValidationErrors((errors: ServerErrors) => setServerErrors(errors))
      .onSuccess((taskPagination: TaskPagination, message: string) => {
        onPaginate && onPaginate(taskPagination);
        onSuccessSnackMessage && onSuccessSnackMessage(message);
        navigation.goBack();
      }, TaskPagination)
      .onFailure((message: string) => onErrorSnackMessage && onErrorSnackMessage(message))
      .onFinished(() => setCreateLoading(false));
  }

  async function updateTask(formData: FormData) {
    const taskId = task instanceof Task ? task.getId() : null;
    if (!taskId) {
      return;
    }

    const formatedFormData = {
      project_id: formData.project_id,
      member_id: formData.member_id,
      priority: formData.priority,
      title: formData.title,
      description: formData.description,
      due_date: formData.due_date.toISOString().slice(0, 19).replace('T', ' '),
    };

    fetchSyncData(
      updateTaskApi(taskId, formatedFormData, {
        per_page: pagination.getPerPage(),
        page: pagination.getCurrentPage(),
      })
    )
      .onStart(() => setEditLoading(true))
      .onValidationErrors((errors: ServerErrors) => {
        setServerErrors(errors);
      })
      .onSuccess((taskPagination: TaskPagination, message: string) => {
        onPaginate && onPaginate(taskPagination);
        onSuccessSnackMessage && onSuccessSnackMessage(message);
        navigation.goBack();
      }, TaskPagination)
      .onFailure((message: string) => onErrorSnackMessage && onErrorSnackMessage(message))
      .onFinished(() => setEditLoading(false));
  }

  function getTaskFormProjects() {
    fetchSyncData(formProjectsApi()).onSuccess(
      (projectCollection: ProjectCollection) => setProjects(projectCollection),
      ProjectCollection
    );
  }

  function getTaskFormMembers() {
    fetchSyncData(formMembersApi()).onSuccess(
      (userCollection: UserCollection) => setMembers(userCollection),
      UserCollection
    );
  }

  useEffect(() => {
    reset();
    getTaskFormProjects();
    getTaskFormMembers();

    if (!task) {
      return;
    }

    setValue('project_id', task.getProjectId());
    setValue('member_id', task.getAssignedToUserId());
    setValue('title', task.getTitle());
    setValue('due_date', new Date(task.getDueDate()));
    setValue('description', task.getDescription());
  }, [task]);

  return (
    <View className="grow bg-white p-4">
      <Autocomplete
        id="task_project_id"
        name="project_id"
        label="Project"
        itemTextKey={Project.getNameAttributeName()}
        itemValueKey={Project.getIdAttributeName()}
        control={control}
        placeholder="Select the task project"
        items={projects}
        errorMessages={[errors.project_id?.message ?? serverErrors?.project_id?.[0]]}
      />
      <Autocomplete
        id="task_member_id"
        name="member_id"
        label="Member"
        itemTextKey={User.getFullNameAttributeName()}
        itemValueKey={User.getIdAttributeName()}
        control={control}
        placeholder="Select the member to associate this task to"
        items={members}
        errorMessages={[errors.member_id?.message ?? serverErrors?.member_id?.[0]]}
      />
      <TextField
        id="task_title"
        name="title"
        label="Title"
        control={control}
        placeholder="Enter the task title"
        errorMessages={[errors.title?.message ?? serverErrors?.title?.[0]]}
      />
      <DateTimePicker
        control={control}
        id="task_due_date"
        name="due_date"
        label="Due Date"
        placeholder={new Date().toDateString()}
        errorMessages={[errors.due_date?.message ?? serverErrors?.due_date?.[0]]}
      />
      <RadioGroup
          id="task_priority"
          name="priority"
          label="Priority"
          control={control}
          items={priorities}
          errorMessages={[errors.priority?.message ?? serverErrors?.priority?.[0]]}
      />
      <TextField
        id="task_description"
        name="description"
        multiline={true}
        numberOfLines={3}
        label="Description"
        control={control}
        placeholder="Describe the task"
        errorMessages={[errors.description?.message ?? serverErrors?.description?.[0]]}
      />
    </View>
  );
};
