// PocketBase Types
// Generated from pb.schema.json

export type id = string;

// Base record interface with common PocketBase fields
export interface BaseRecord {
  id: id;
  created: string;
  updated: string;
}


// Auth record interface
export interface AuthRecord extends BaseRecord {
  email: string;
  emailVisibility: boolean;
}

export interface UserRecord extends AuthRecord {
  name?: string;
  avatar?: string;
}

// Application tables
export interface AssigneeTrackedRecord extends BaseRecord {
  user?: id;
  assignee?: id;
  card?: id;
}

export interface BodyTrackedRecord extends BaseRecord {
  value?: string;
  card?: id;
  user?: id;
}

export interface CardRecord extends BaseRecord {
  project?: id;
  user?: id;
}

export interface CategoryRecord extends BaseRecord {
  name?: string;
}

export interface CategoryTrackedRecord extends BaseRecord {
  card?: id;
  user?: id;
  value?: string;
}

export interface CommentTrackedRecord extends BaseRecord {
  value?: string;
  card?: id;
  user?: id;
  meta_comment_id?: id;
  action?: 'add' | 'remove';
}

export interface MetaTrackedRecord extends BaseRecord {
  value?: string;
  action?: 'add' | 'remove';
  type?: 'tag' | 'label';
  card?: id;
}

export interface PriorityTrackedRecord extends BaseRecord {
  value?: number;
  card?: id;
  user?: id;
}

export interface ProjectRecord extends BaseRecord {
  name?: string;
  workflow?: id;
}

export interface StatusRecord extends BaseRecord {
  name?: string;
  is_active?: boolean;
  is_terminal?: boolean;
  position?: number;
}

export interface StatusTrackedRecord extends BaseRecord {
  card?: id;
  user?: id;
  value?: string;
}

export interface TitleTrackedRecord extends BaseRecord {
  value?: string;
  card?: id;
  user?: id;
}

export interface WorkflowRecord extends BaseRecord {
  name?: string;
  statuses?: id[];
  categories?: id[];
}

// View tables
export interface CardsSimpleRecord {
  id: id;
  card?: string;
  assignee?: string;
  assigneeId?: id;
  creator?: string;
  creatorId?: id;
  project?: string;
  projectId?: id;
  title?: string;
  body?: string;
  category?: string;
  priority?: number;
  status?: string;
  statusId?: id;
}

export interface CreateCard {
  project: id;
  title: string;
  assignee: id;
  body: string;
  status: id;
  priority: number;
  category: id;
  tags: ({ name: string } | string)[];
}

// Type aliases for convenience
export type User = UserRecord;
export type Card = CardRecord;
export type Project = ProjectRecord;
export type Status = StatusRecord;
export type Category = CategoryRecord;
export type Workflow = WorkflowRecord;

