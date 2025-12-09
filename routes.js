import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/blog',
    component: ComponentCreator('/blog', 'b2f'),
    exact: true
  },
  {
    path: '/blog/archive',
    component: ComponentCreator('/blog/archive', '182'),
    exact: true
  },
  {
    path: '/blog/authors',
    component: ComponentCreator('/blog/authors', '0b7'),
    exact: true
  },
  {
    path: '/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/blog/authors/all-sebastien-lorber-articles', '4a1'),
    exact: true
  },
  {
    path: '/blog/authors/yangshun',
    component: ComponentCreator('/blog/authors/yangshun', 'a68'),
    exact: true
  },
  {
    path: '/blog/first-blog-post',
    component: ComponentCreator('/blog/first-blog-post', '89a'),
    exact: true
  },
  {
    path: '/blog/long-blog-post',
    component: ComponentCreator('/blog/long-blog-post', '9ad'),
    exact: true
  },
  {
    path: '/blog/mdx-blog-post',
    component: ComponentCreator('/blog/mdx-blog-post', 'e9f'),
    exact: true
  },
  {
    path: '/blog/tags',
    component: ComponentCreator('/blog/tags', '287'),
    exact: true
  },
  {
    path: '/blog/tags/docusaurus',
    component: ComponentCreator('/blog/tags/docusaurus', '704'),
    exact: true
  },
  {
    path: '/blog/tags/facebook',
    component: ComponentCreator('/blog/tags/facebook', '858'),
    exact: true
  },
  {
    path: '/blog/tags/hello',
    component: ComponentCreator('/blog/tags/hello', '299'),
    exact: true
  },
  {
    path: '/blog/tags/hola',
    component: ComponentCreator('/blog/tags/hola', '00d'),
    exact: true
  },
  {
    path: '/blog/welcome',
    component: ComponentCreator('/blog/welcome', 'd2b'),
    exact: true
  },
  {
    path: '/markdown-page',
    component: ComponentCreator('/markdown-page', '3d7'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', '034'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', '889'),
        routes: [
          {
            path: '/docs/tags',
            component: ComponentCreator('/docs/tags', 'fce'),
            exact: true
          },
          {
            path: '/docs/tags/collisions',
            component: ComponentCreator('/docs/tags/collisions', '691'),
            exact: true
          },
          {
            path: '/docs/tags/digital-twin',
            component: ComponentCreator('/docs/tags/digital-twin', 'd18'),
            exact: true
          },
          {
            path: '/docs/tags/gazebo',
            component: ComponentCreator('/docs/tags/gazebo', 'a4c'),
            exact: true
          },
          {
            path: '/docs/tags/physics',
            component: ComponentCreator('/docs/tags/physics', '134'),
            exact: true
          },
          {
            path: '/docs/tags/ros-2',
            component: ComponentCreator('/docs/tags/ros-2', '361'),
            exact: true
          },
          {
            path: '/docs/tags/sdf',
            component: ComponentCreator('/docs/tags/sdf', '2fe'),
            exact: true
          },
          {
            path: '/docs/tags/urdf',
            component: ComponentCreator('/docs/tags/urdf', 'f09'),
            exact: true
          },
          {
            path: '/docs',
            component: ComponentCreator('/docs', 'c7b'),
            routes: [
              {
                path: '/docs/intro',
                component: ComponentCreator('/docs/intro', '61d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module1/ch01-ros2-architecture',
                component: ComponentCreator('/docs/Module1/ch01-ros2-architecture', 'eb1'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module1/ch02-nodes-topics-services',
                component: ComponentCreator('/docs/Module1/ch02-nodes-topics-services', '4e0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module1/ch03-python-agents-rclpy',
                component: ComponentCreator('/docs/Module1/ch03-python-agents-rclpy', 'e03'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module1/ch04-urdf-for-humanoids',
                component: ComponentCreator('/docs/Module1/ch04-urdf-for-humanoids', '9b0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module1/intro',
                component: ComponentCreator('/docs/Module1/intro', '1d2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module2/ch01-gazebo-physics-and-collisions',
                component: ComponentCreator('/docs/Module2/ch01-gazebo-physics-and-collisions', '4e8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module2/ch02-digital-twin-environment-design',
                component: ComponentCreator('/docs/Module2/ch02-digital-twin-environment-design', '576'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module2/intro',
                component: ComponentCreator('/docs/Module2/intro', '97b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module3/Introduction-to-AI-Robot-Brain',
                component: ComponentCreator('/docs/Module3/Introduction-to-AI-Robot-Brain', '344'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module3/Isaac-ROS-VSLAM-and-Nav2-Planning',
                component: ComponentCreator('/docs/Module3/Isaac-ROS-VSLAM-and-Nav2-Planning', '47f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module3/Isaac-Sim-Simulation',
                component: ComponentCreator('/docs/Module3/Isaac-Sim-Simulation', 'ebb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module4/ch01-voice-to-action',
                component: ComponentCreator('/docs/Module4/ch01-voice-to-action', 'be2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module4/ch02-llm-cognitive-planning',
                component: ComponentCreator('/docs/Module4/ch02-llm-cognitive-planning', '9d9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module4/ch03-vision-and-navigation',
                component: ComponentCreator('/docs/Module4/ch03-vision-and-navigation', '152'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module4/ch04-capstone-autonomous-humanoid',
                component: ComponentCreator('/docs/Module4/ch04-capstone-autonomous-humanoid', '5b3'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Module4/intro',
                component: ComponentCreator('/docs/Module4/intro', 'da8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/specs/ai-robot-brain-isaac-004/checklists/specs-004-ai-robot-brain-isaac-checklists-requirements',
                component: ComponentCreator('/docs/specs/ai-robot-brain-isaac-004/checklists/specs-004-ai-robot-brain-isaac-checklists-requirements', '902'),
                exact: true
              },
              {
                path: '/docs/specs/ai-robot-brain-isaac-004/specs-004-ai-robot-brain-isaac-plan',
                component: ComponentCreator('/docs/specs/ai-robot-brain-isaac-004/specs-004-ai-robot-brain-isaac-plan', '7db'),
                exact: true
              },
              {
                path: '/docs/specs/ai-robot-brain-isaac-004/specs-004-ai-robot-brain-isaac-spec',
                component: ComponentCreator('/docs/specs/ai-robot-brain-isaac-004/specs-004-ai-robot-brain-isaac-spec', '2eb'),
                exact: true
              },
              {
                path: '/docs/specs/ai-robot-brain-isaac-004/specs-004-ai-robot-brain-isaac-tasks',
                component: ComponentCreator('/docs/specs/ai-robot-brain-isaac-004/specs-004-ai-robot-brain-isaac-tasks', 'd0a'),
                exact: true
              },
              {
                path: '/docs/specs/ai-robot-brain-isaac-006/checklists/specs-006-ai-robot-brain-isaac-checklists-requirements',
                component: ComponentCreator('/docs/specs/ai-robot-brain-isaac-006/checklists/specs-006-ai-robot-brain-isaac-checklists-requirements', '43e'),
                exact: true
              },
              {
                path: '/docs/specs/ai-robot-brain-isaac-006/contracts/specs-006-ai-robot-brain-isaac-contracts-content-structure',
                component: ComponentCreator('/docs/specs/ai-robot-brain-isaac-006/contracts/specs-006-ai-robot-brain-isaac-contracts-content-structure', '146'),
                exact: true
              },
              {
                path: '/docs/specs/ai-robot-brain-isaac-006/specs-006-ai-robot-brain-isaac-data-model',
                component: ComponentCreator('/docs/specs/ai-robot-brain-isaac-006/specs-006-ai-robot-brain-isaac-data-model', '200'),
                exact: true
              },
              {
                path: '/docs/specs/ai-robot-brain-isaac-006/specs-006-ai-robot-brain-isaac-plan',
                component: ComponentCreator('/docs/specs/ai-robot-brain-isaac-006/specs-006-ai-robot-brain-isaac-plan', '008'),
                exact: true
              },
              {
                path: '/docs/specs/ai-robot-brain-isaac-006/specs-006-ai-robot-brain-isaac-quickstart',
                component: ComponentCreator('/docs/specs/ai-robot-brain-isaac-006/specs-006-ai-robot-brain-isaac-quickstart', 'c30'),
                exact: true
              },
              {
                path: '/docs/specs/ai-robot-brain-isaac-006/specs-006-ai-robot-brain-isaac-research',
                component: ComponentCreator('/docs/specs/ai-robot-brain-isaac-006/specs-006-ai-robot-brain-isaac-research', 'fdf'),
                exact: true
              },
              {
                path: '/docs/specs/ai-robot-brain-isaac-006/specs-006-ai-robot-brain-isaac-spec',
                component: ComponentCreator('/docs/specs/ai-robot-brain-isaac-006/specs-006-ai-robot-brain-isaac-spec', 'adf'),
                exact: true
              },
              {
                path: '/docs/specs/ai-robot-brain-isaac-006/specs-006-ai-robot-brain-isaac-tasks',
                component: ComponentCreator('/docs/specs/ai-robot-brain-isaac-006/specs-006-ai-robot-brain-isaac-tasks', 'ef4'),
                exact: true
              },
              {
                path: '/docs/specs/digital-twin-simulation-003/checklists/specs-003-digital-twin-simulation-checklists-requirements',
                component: ComponentCreator('/docs/specs/digital-twin-simulation-003/checklists/specs-003-digital-twin-simulation-checklists-requirements', '812'),
                exact: true
              },
              {
                path: '/docs/specs/digital-twin-simulation-003/contracts/specs-003-digital-twin-simulation-contracts-content-structure',
                component: ComponentCreator('/docs/specs/digital-twin-simulation-003/contracts/specs-003-digital-twin-simulation-contracts-content-structure', '924'),
                exact: true
              },
              {
                path: '/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-content-plan',
                component: ComponentCreator('/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-content-plan', 'bd6'),
                exact: true
              },
              {
                path: '/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-data-model',
                component: ComponentCreator('/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-data-model', '449'),
                exact: true
              },
              {
                path: '/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-plan',
                component: ComponentCreator('/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-plan', 'f35'),
                exact: true
              },
              {
                path: '/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-quickstart',
                component: ComponentCreator('/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-quickstart', 'e47'),
                exact: true
              },
              {
                path: '/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-research',
                component: ComponentCreator('/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-research', 'a21'),
                exact: true
              },
              {
                path: '/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-spec',
                component: ComponentCreator('/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-spec', '023'),
                exact: true
              },
              {
                path: '/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-tasks',
                component: ComponentCreator('/docs/specs/digital-twin-simulation-003/specs-003-digital-twin-simulation-tasks', 'e93'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-001/checklists/specs-ros2-nervous-system-001-checklists-requirements',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-001/checklists/specs-ros2-nervous-system-001-checklists-requirements', '070'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-001/contracts/specs-001-ros2-nervous-system-contracts-ros2-interfaces',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-001/contracts/specs-001-ros2-nervous-system-contracts-ros2-interfaces', '7bb'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-001/specs-001-ros2-nervous-system-data-model',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-001/specs-001-ros2-nervous-system-data-model', '911'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-001/specs-001-ros2-nervous-system-quickstart',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-001/specs-001-ros2-nervous-system-quickstart', '0bd'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-001/specs-001-ros2-nervous-system-research',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-001/specs-001-ros2-nervous-system-research', '2dc'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-001/specs-ros2-nervous-system-001-plan',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-001/specs-ros2-nervous-system-001-plan', '862'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-001/specs-ros2-nervous-system-001-spec',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-001/specs-ros2-nervous-system-001-spec', '7f1'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-001/specs-ros2-nervous-system-001-tasks',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-001/specs-ros2-nervous-system-001-tasks', '41b'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-008/checklists/specs-008-ros2-nervous-system-checklists-requirements',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-008/checklists/specs-008-ros2-nervous-system-checklists-requirements', '125'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-008/research/specs-008-ros2-nervous-system-research-nodes_topics_services_sources',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-008/research/specs-008-ros2-nervous-system-research-nodes_topics_services_sources', 'e11'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-008/research/specs-008-ros2-nervous-system-research-rclpy_sources',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-008/research/specs-008-ros2-nervous-system-research-rclpy_sources', '48d'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-008/research/specs-008-ros2-nervous-system-research-ros2_keypoints',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-008/research/specs-008-ros2-nervous-system-research-ros2_keypoints', '331'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-008/research/specs-008-ros2-nervous-system-research-ros2_sources',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-008/research/specs-008-ros2-nervous-system-research-ros2_sources', '945'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-008/research/specs-008-ros2-nervous-system-research-urdf_sources',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-008/research/specs-008-ros2-nervous-system-research-urdf_sources', 'e3d'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-008/specs-008-ros2-nervous-system-data-model',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-008/specs-008-ros2-nervous-system-data-model', '5a8'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-008/specs-008-ros2-nervous-system-plan',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-008/specs-008-ros2-nervous-system-plan', '660'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-008/specs-008-ros2-nervous-system-quickstart',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-008/specs-008-ros2-nervous-system-quickstart', '8ed'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-008/specs-008-ros2-nervous-system-research',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-008/specs-008-ros2-nervous-system-research', '534'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-008/specs-008-ros2-nervous-system-spec',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-008/specs-008-ros2-nervous-system-spec', '824'),
                exact: true
              },
              {
                path: '/docs/specs/ros2-nervous-system-008/specs-008-ros2-nervous-system-tasks',
                component: ComponentCreator('/docs/specs/ros2-nervous-system-008/specs-008-ros2-nervous-system-tasks', 'ebf'),
                exact: true
              },
              {
                path: '/docs/specs/test-001/specs-test-001-spec',
                component: ComponentCreator('/docs/specs/test-001/specs-test-001-spec', '847'),
                exact: true
              },
              {
                path: '/docs/specs/test-002/specs-002-test-plan',
                component: ComponentCreator('/docs/specs/test-002/specs-002-test-plan', 'd3c'),
                exact: true
              },
              {
                path: '/docs/specs/test-002/specs-002-test-spec',
                component: ComponentCreator('/docs/specs/test-002/specs-002-test-spec', '03c'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-005/checklists/specs-005-vla-module-checklists-requirements',
                component: ComponentCreator('/docs/specs/vla-module-005/checklists/specs-005-vla-module-checklists-requirements', '77f'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-005/contracts/specs-005-vla-module-contracts-content-structure',
                component: ComponentCreator('/docs/specs/vla-module-005/contracts/specs-005-vla-module-contracts-content-structure', '200'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-005/specs-005-vla-module-data-model',
                component: ComponentCreator('/docs/specs/vla-module-005/specs-005-vla-module-data-model', '7ae'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-005/specs-005-vla-module-plan',
                component: ComponentCreator('/docs/specs/vla-module-005/specs-005-vla-module-plan', 'b12'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-005/specs-005-vla-module-quickstart',
                component: ComponentCreator('/docs/specs/vla-module-005/specs-005-vla-module-quickstart', 'c24'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-005/specs-005-vla-module-research',
                component: ComponentCreator('/docs/specs/vla-module-005/specs-005-vla-module-research', 'b7c'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-005/specs-005-vla-module-spec',
                component: ComponentCreator('/docs/specs/vla-module-005/specs-005-vla-module-spec', 'd29'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-005/specs-005-vla-module-tasks',
                component: ComponentCreator('/docs/specs/vla-module-005/specs-005-vla-module-tasks', '6e9'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-007/checklists/specs-007-vla-module-checklists-requirements',
                component: ComponentCreator('/docs/specs/vla-module-007/checklists/specs-007-vla-module-checklists-requirements', 'f03'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-007/specs-007-vla-module-data-model',
                component: ComponentCreator('/docs/specs/vla-module-007/specs-007-vla-module-data-model', 'efc'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-007/specs-007-vla-module-plan',
                component: ComponentCreator('/docs/specs/vla-module-007/specs-007-vla-module-plan', '823'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-007/specs-007-vla-module-quickstart',
                component: ComponentCreator('/docs/specs/vla-module-007/specs-007-vla-module-quickstart', 'ee1'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-007/specs-007-vla-module-research',
                component: ComponentCreator('/docs/specs/vla-module-007/specs-007-vla-module-research', '042'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-007/specs-007-vla-module-spec',
                component: ComponentCreator('/docs/specs/vla-module-007/specs-007-vla-module-spec', '19d'),
                exact: true
              },
              {
                path: '/docs/specs/vla-module-007/specs-007-vla-module-tasks',
                component: ComponentCreator('/docs/specs/vla-module-007/specs-007-vla-module-tasks', '664'),
                exact: true
              },
              {
                path: '/docs/tutorial-basics/congratulations',
                component: ComponentCreator('/docs/tutorial-basics/congratulations', '458'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-basics/create-a-blog-post',
                component: ComponentCreator('/docs/tutorial-basics/create-a-blog-post', '108'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-basics/create-a-document',
                component: ComponentCreator('/docs/tutorial-basics/create-a-document', '8fc'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-basics/create-a-page',
                component: ComponentCreator('/docs/tutorial-basics/create-a-page', '951'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-basics/deploy-your-site',
                component: ComponentCreator('/docs/tutorial-basics/deploy-your-site', '4f5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-basics/markdown-features',
                component: ComponentCreator('/docs/tutorial-basics/markdown-features', 'b05'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-extras/manage-docs-versions',
                component: ComponentCreator('/docs/tutorial-extras/manage-docs-versions', '978'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorial-extras/translate-your-site',
                component: ComponentCreator('/docs/tutorial-extras/translate-your-site', 'f9a'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '2e1'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
