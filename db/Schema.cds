namespace demo.db;

using { managed } from '@sap/cds/common';

entity Projects : managed {
  key ID          : UUID;
      projectName : String(120);
      projectOwner: String(80);

  tasks : Composition of many Tasks
            on tasks.project = $self;
}

entity Tasks : managed {
  key ID     : UUID ;
      title  : String(150);
      status : String(20);

  project  : Association to Projects;
  assignee : Association to Users;
}

entity Users : managed {
  key ID    : UUID;
      name  : String(80);
      email : String(120);

  assignedTasks : Association to many Tasks
                    on assignedTasks.assignee = $self;
}
