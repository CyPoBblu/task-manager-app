import { TASK_STATUSES, TASK_TYPES, PRIORITIES } from '../utils/constants';

export const CURRENT_USER = {
  id: 'user_1',
  fullName: 'Алексей Иванов',
  position: 'Team Lead',
  department: 'Development',
  email: 'admin@task.com',
  password: 'admin123'
};

export const TEAM_MEMBERS = [
  {
    id: 'user_1',
    fullName: 'Алексей Иванов',
    position: 'Team Lead',
    department: 'Development',
    email: 'admin@task.com',
    password: 'admin123'
  },
  {
    id: 'user_2',
    fullName: 'Мария Петрова',
    position: 'Senior Frontend Developer',
    department: 'Development',
    email: 'maria@task.com',
    password: 'password123'
  },
  {
    id: 'user_3',
    fullName: 'Иван Сидоров',
    position: 'Backend Developer',
    department: 'Development',
    email: 'ivan@task.com',
    password: 'password123'
  },
  {
    id: 'user_4',
    fullName: 'Елена Смирнова',
    position: 'QA Engineer',
    department: 'QA',
    email: 'elena@task.com',
    password: 'password123'
  },
  {
    id: 'user_5',
    fullName: 'Дмитрий Козлов',
    position: 'DevOps Engineer',
    department: 'Infrastructure',
    email: 'dmitry@task.com',
    password: 'password123'
  },
  {
    id: 'user_6',
    fullName: 'Анна Морозова',
    position: 'UX/UI Designer',
    department: 'Design',
    email: 'anna@task.com',
    password: 'password123'
  }
];

export const CURRENT_SPRINT = {
  id: 'sprint_1',
  name: 'Sprint 1 - Q4 2026',
  goal: 'Завершить разработку авторизации и интеграции с API',
  status: 'In Progress',
  startDate: '2026-08-01',
  endDate: '2026-08-28',
  progressPercent: 45,
  remainingIssues: 8,
  totalHours: 160,
  completedHours: 72,
  duration: 20
};

export const TASKS = [
  {
    id: 'QS-9691',
    title: 'Реализовать авторизацию через JWT',
    subtitle: 'Вход через email и пароль с двухфакторной аутентификацией',
    author: 'user_1',
    assignee: 'user_2',
    estimatedHours: 14,
    formattedTime: '1д.6ч',
    description: 'Необходимо реализовать полноценную систему авторизации с использованием JWT токенов. Включает регистрацию, логин, logout, обновление токена и защиту роутов. Требуется интеграция с Google Authenticator для 2FA.',
    comments: 'Использовать библиотеку jsonwebtoken. Для хранения токена использовать httpOnly куки. Настроить refresh token механизм.',
    watchers: ['user_3', 'user_4'],
    status: TASK_STATUSES.IN_PROGRESS,
    type: TASK_TYPES.STORY,
    priority: PRIORITIES.HIGH,
    createdAt: '2026-08-01T10:00:00Z',
    updatedAt: '2026-08-05T14:30:00Z'
  },
  {
    id: 'KJ-8885',
    title: 'Разработать страницу профиля пользователя',
    subtitle: 'Отображение и редактирование личных данных и аватара',
    author: 'user_2',
    assignee: 'user_3',
    estimatedHours: 8,
    formattedTime: '8ч',
    description: 'Создать страницу профиля с возможностью редактирования личной информации, смены пароля и загрузки аватара. Реализовать валидацию всех полей и предпросмотр аватара.',
    comments: 'Использовать React Hook Form для валидации формы. Поддержка drag-and-drop для загрузки аватара.',
    watchers: ['user_1'],
    status: TASK_STATUSES.TODO,
    type: TASK_TYPES.TASK,
    priority: PRIORITIES.MEDIUM,
    createdAt: '2026-08-03T09:00:00Z',
    updatedAt: '2026-08-03T09:00:00Z'
  },
  {
    id: 'BH-4521',
    title: 'Исправить баг с отображением дат в календаре',
    subtitle: 'Некорректное отображение при смене часового пояса',
    author: 'user_4',
    assignee: 'user_2',
    estimatedHours: 4,
    formattedTime: '4ч',
    description: 'При смене временной зоны в настройках системы даты в календаре отображаются с задержкой в один день. Необходимо исправить логику работы с датами и добавить unit-тесты.',
    comments: 'Проблема в компоненте DatePicker. Использовать библиотеку date-fns для работы с датами. Добавить тесты для всех часовых поясов.',
    watchers: ['user_1', 'user_3'],
    status: TASK_STATUSES.REVIEW,
    type: TASK_TYPES.BUG,
    priority: PRIORITIES.HIGH,
    createdAt: '2026-08-02T16:00:00Z',
    updatedAt: '2026-08-06T11:00:00Z'
  },
  {
    id: 'NW-6419',
    title: 'Настроить CI/CD для проекта',
    subtitle: 'Автоматическая сборка и деплой на стейджинг и продакшн',
    author: 'user_1',
    assignee: 'user_5',
    estimatedHours: 12,
    formattedTime: '1д.4ч',
    description: 'Настроить GitHub Actions для автоматической сборки, тестирования и деплоя приложения на сервер при каждом пуше в основную ветку. Разделить на stage и production окружения.',
    comments: 'Включить stage и production окружения. Настроить уведомления о статусе сборки в Slack. Добавить авто-тесты перед деплоем.',
    watchers: ['user_2', 'user_6'],
    status: TASK_STATUSES.TODO,
    type: TASK_TYPES.TASK,
    priority: PRIORITIES.MEDIUM,
    createdAt: '2026-08-04T11:30:00Z',
    updatedAt: '2026-08-04T11:30:00Z'
  },
  {
    id: 'RT-7350',
    title: 'Дизайн главной страницы приложения',
    subtitle: 'Разработать макет и стили для главной страницы',
    author: 'user_1',
    assignee: 'user_6',
    estimatedHours: 16,
    formattedTime: '2д',
    description: 'Разработать современный дизайн главной страницы с использованием Figma. Создать адаптивную верстку для всех устройств. Внедрить дизайн-систему.',
    comments: 'Использовать дизайн-систему Material Design. Провести UX-исследование целевой аудитории.',
    watchers: ['user_1', 'user_2'],
    status: TASK_STATUSES.DONE,
    type: TASK_TYPES.STORY,
    priority: PRIORITIES.HIGH,
    createdAt: '2026-07-25T08:00:00Z',
    updatedAt: '2026-07-30T18:00:00Z'
  },
  {
    id: 'ML-2834',
    title: 'Разработать REST API для задач',
    subtitle: 'CRUD операции для управления задачами',
    author: 'user_1',
    assignee: 'user_3',
    estimatedHours: 20,
    formattedTime: '2д.4ч',
    description: 'Разработать полноценный REST API для управления задачами с использованием Node.js и Express. Включает авторизацию, валидацию и документацию Swagger.',
    comments: 'Использовать Prisma ORM. PostgreSQL в качестве БД. Написать интеграционные тесты.',
    watchers: ['user_1', 'user_4'],
    status: TASK_STATUSES.IN_PROGRESS,
    type: TASK_TYPES.TASK,
    priority: PRIORITIES.HIGH,
    createdAt: '2026-08-06T10:00:00Z',
    updatedAt: '2026-08-07T16:00:00Z'
  },
  {
    id: 'SN-5678',
    title: 'Написать unit-тесты для компонентов',
    subtitle: 'Покрытие тестами всех React компонентов',
    author: 'user_4',
    assignee: 'user_2',
    estimatedHours: 6,
    formattedTime: '6ч',
    description: 'Написать unit-тесты для всех React компонентов с использованием Jest и React Testing Library. Достичь покрытия не менее 80%.',
    comments: 'Использовать @testing-library/react. Написать тесты для всех пользовательских хуков.',
    watchers: ['user_1'],
    status: TASK_STATUSES.TODO,
    type: TASK_TYPES.TASK,
    priority: PRIORITIES.LOW,
    createdAt: '2026-08-08T14:00:00Z',
    updatedAt: '2026-08-08T14:00:00Z'
  },
  {
    id: 'HP-9012',
    title: 'Интеграция с платежной системой Stripe',
    subtitle: 'Прием платежей и управление подписками',
    author: 'user_1',
    assignee: 'user_3',
    estimatedHours: 24,
    formattedTime: '3д',
    description: 'Интегрировать Stripe API для приема платежей. Реализовать систему подписок, одноразовые платежи и вебхуки для обработки событий.',
    comments: 'Использовать Stripe SDK. Настроить тестовые и продакшн ключи. Реализовать обработку ошибок.',
    watchers: ['user_2', 'user_5'],
    status: TASK_STATUSES.REVIEW,
    type: TASK_TYPES.STORY,
    priority: PRIORITIES.HIGH,
    createdAt: '2026-08-05T09:00:00Z',
    updatedAt: '2026-08-07T12:00:00Z'
  },
  {
    id: 'DT-3456',
    title: 'Настройка базы данных PostgreSQL',
    subtitle: 'Создание схемы и миграций для проекта',
    author: 'user_1',
    assignee: 'user_5',
    estimatedHours: 10,
    formattedTime: '1д.2ч',
    description: 'Создать схему базы данных для проекта. Настроить миграции с использованием Prisma. Оптимизировать индексы для производительности.',
    comments: 'Использовать Prisma Migrate. Добавить seed данные для разработки.',
    watchers: ['user_3'],
    status: TASK_STATUSES.DONE,
    type: TASK_TYPES.TASK,
    priority: PRIORITIES.MEDIUM,
    createdAt: '2026-07-20T12:00:00Z',
    updatedAt: '2026-07-22T16:00:00Z'
  },
  {
    id: 'VM-7890',
    title: 'Создать систему логирования',
    subtitle: 'Централизованное логирование для всего приложения',
    author: 'user_1',
    assignee: 'user_5',
    estimatedHours: 8,
    formattedTime: '8ч',
    description: 'Создать централизованную систему логирования с использованием Winston и ELK стека. Логировать все API запросы и ошибки.',
    comments: 'Настроить логирование в JSON формате. Интеграция с Elasticsearch и Kibana.',
    watchers: ['user_1'],
    status: TASK_STATUSES.TODO,
    type: TASK_TYPES.TASK,
    priority: PRIORITIES.MEDIUM,
    createdAt: '2026-08-09T11:00:00Z',
    updatedAt: '2026-08-09T11:00:00Z'
  }
];

export const COMPLETED_ISSUES = TASKS
  .filter(task => task.status === TASK_STATUSES.DONE)
  .map(task => ({
    ...task,
    closedDate: task.updatedAt || task.createdAt
  }));

export const PRODUCT_TASKS = TASKS.filter(t => t.type !== TASK_TYPES.BUG);
export const BACKLOG_TASKS = TASKS.filter(t => t.status === TASK_STATUSES.TODO);

export const generateBurndownData = () => {
  const data = [];
  const start = new Date(CURRENT_SPRINT.startDate);
  const end = new Date(CURRENT_SPRINT.endDate);
  
  const totalHours = TASKS.reduce((sum, task) => sum + (task.estimatedHours || 0), 0);
  let remainingTasks = TASKS.length;
  let remainingHours = totalHours;
  let completedTasks = 0;
  let completedHours = 0;
  let dayCount = 0;
  
  const totalWorkDays = 18;
  
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dayOfWeek = d.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      dayCount++;
      
      const tasksDecrease = Math.min(
        Math.floor(Math.random() * 3) + 1,
        remainingTasks
      );
      const hoursDecrease = Math.min(
        Math.floor(Math.random() * 8) + 2,
        remainingHours
      );
      
      const shouldDecrease = Math.random() > 0.2;
      
      if (shouldDecrease) {
        remainingTasks = Math.max(0, remainingTasks - tasksDecrease);
        remainingHours = Math.max(0, remainingHours - hoursDecrease);
        completedTasks = TASKS.length - remainingTasks;
        completedHours = totalHours - remainingHours;
      }
      
      const idealTasks = Math.max(0, TASKS.length - (TASKS.length / totalWorkDays) * dayCount);
      const idealHours = Math.max(0, totalHours - (totalHours / totalWorkDays) * dayCount);
      
      data.push({
        date: new Date(d).toISOString().split('T')[0],
        remainingTasks: Math.round(remainingTasks),
        completedTasks: Math.round(completedTasks),
        remainingHours: Math.round(remainingHours),
        completedHours: Math.round(completedHours),
        idealTasks: Math.round(idealTasks * 100) / 100,
        idealHours: Math.round(idealHours * 100) / 100
      });
    }
  }
  return data;
};

export const STATISTICS = {
  totalIssues: TASKS.length,
  openIssues: TASKS.filter(t => t.status !== TASK_STATUSES.DONE).length,
  closedIssues: TASKS.filter(t => t.status === TASK_STATUSES.DONE).length,
  totalHours: TASKS.reduce((sum, t) => sum + (t.estimatedHours || 0), 0),
  completedHours: TASKS
    .filter(t => t.status === TASK_STATUSES.DONE)
    .reduce((sum, t) => sum + (t.estimatedHours || 0), 0),
  burndownData: generateBurndownData(),
  tasksByAssignee: TEAM_MEMBERS.map(member => ({
    assignee: member.fullName,
    count: TASKS.filter(t => t.assignee === member.id).length
  })),
  tasksByPriority: {
    High: TASKS.filter(t => t.priority === PRIORITIES.HIGH).length,
    Medium: TASKS.filter(t => t.priority === PRIORITIES.MEDIUM).length,
    Low: TASKS.filter(t => t.priority === PRIORITIES.LOW).length
  },
  tasksByType: {
    Story: TASKS.filter(t => t.type === TASK_TYPES.STORY).length,
    Task: TASKS.filter(t => t.type === TASK_TYPES.TASK).length,
    Bug: TASKS.filter(t => t.type === TASK_TYPES.BUG).length
  }
};