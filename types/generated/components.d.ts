import type { Schema, Struct } from '@strapi/strapi';

export interface ProjectsTagName extends Struct.ComponentSchema {
  collectionName: 'components_projects_tag_names';
  info: {
    displayName: 'tagName';
  };
  attributes: {
    name: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'projects.tag-name': ProjectsTagName;
    }
  }
}
