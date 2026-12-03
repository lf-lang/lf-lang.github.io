import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  handbookSidebar: [
    {
      "type": "doc",
      "id": "introduction"
    },
    {
      "type": "doc",
      "id": "installation"
    },
    {
      "type": "doc",
      "id": "videos"
    },
    {
      "type": "category",
      "label": "Writing Reactors",
      "collapsible": true,
      "collapsed": true,
      "items": [
        {
          "type": "doc",
          "id": "writing-reactors/a-first-reactor"
        },
        {
          "type": "doc",
          "id": "writing-reactors/inputs-and-outputs"
        },
        {
          "type": "doc",
          "id": "writing-reactors/parameters-and-state-variables"
        },
        {
          "type": "doc",
          "id": "writing-reactors/time-and-timers"
        },
        {
          "type": "doc",
          "id": "writing-reactors/composing-reactors"
        },
        {
          "type": "doc",
          "id": "writing-reactors/importing-packages"
        },
        {
          "type": "doc",
          "id": "writing-reactors/reactions"
        },
        {
          "type": "doc",
          "id": "writing-reactors/reaction-declarations"
        },
        {
          "type": "doc",
          "id": "writing-reactors/methods"
        },
        {
          "type": "doc",
          "id": "writing-reactors/causality-loops"
        },
        {
          "type": "doc",
          "id": "writing-reactors/extending-reactors"
        },
        {
          "type": "doc",
          "id": "writing-reactors/actions"
        },
        {
          "type": "doc",
          "id": "writing-reactors/superdense-time"
        },
        {
          "type": "doc",
          "id": "writing-reactors/modal-models"
        },
        {
          "type": "doc",
          "id": "writing-reactors/deadlines"
        },

        {
          "type": "doc",
          "id": "writing-reactors/multiports-and-banks"
        },
        {
          "type": "doc",
          "id": "writing-reactors/generics"
        },

        {
          "type": "doc",
          "id": "writing-reactors/preambles"
        },
        {
          "type": "doc",
          "id": "writing-reactors/async-await"
        },
        {
          "type": "doc",
          "id": "writing-reactors/distributed-execution"
        },
        {
          "type": "doc",
          "id": "writing-reactors/transient-federates"
        },
        {
          "type": "doc",
          "id": "writing-reactors/polyglot"
        },
        {
          "type": "doc",
          "id": "writing-reactors/termination"
        },
      ]
    },
    {
      "type": "category",
      "label": "Tools",
      "collapsible": true,
      "collapsed": true,
      "items": [
        {
          "type": "doc",
          "id": "tools/code-extension"
        },
        {
          "type": "doc",
          "id": "tools/command-line-tools"
        },
        {
            "type": "doc",
            "id": "tools/documentation"
        },
        {
          "type": "doc",
          "id": "tools/troubleshooting"
        }
      ]
    },
    {
      "type": "category",
      "label": "Reference",
      "collapsible": true,
      "collapsed": true,
      "items": [
        {
            "type": "doc",
            "id": "reference/docker-support"
        },
        {
          "type": "doc",
          "id": "reference/expressions"
        },
        {
          "type": "doc",
          "id": "reference/target-language-details"
        },
        {
          "type": "doc",
          "id": "reference/target-declaration"
        },
        {
          "type": "doc",
          "id": "reference/tracing"
        },
        {
          "type": "doc",
          "id": "reference/security"
        },
      ]
    },
    {
      "type": "category",
      "label": "Embedded Platforms",
      "collapsible": true,
      "collapsed": true,
      "items": [
        {
          "type": "doc",
          "id": "embedded/arduino"
        },
        {
          "type": "doc",
          "id": "embedded/patmos"
        },
        {
          "type": "doc",
          "id": "embedded/zephyr"
        },
        {
          "type": "doc",
          "id": "embedded/rp2040"
        },
        {
          "type": "doc",
          "id": "embedded/nRF52"
        },
        {
          "type": "doc",
          "id": "embedded/flexpret"
        },
        {
          "type": "doc",
          "id": "embedded/stm32"
        },
        {
          "type": "doc",
          "id": "embedded/esp32"
        }
      ]
    },
    {
      "type": "category",
      "label": "Developer",
      "collapsible": true,
      "collapsed": true,
      "items": [
        {
          "type": "doc",
          "id": "developer/contributing"
        },
        {
          "type": "doc",
          "id": "developer/documentation"
        },
        {
          "type": "doc",
          "id": "developer/developer-intellij-setup"
        },
        {
          "type": "doc",
          "id": "developer/downloading-and-building"
        },
        {
          "type": "doc",
          "id": "developer/debugging-generated-code"
        },
        {
            "type": "doc",
            "id": "developer/on-target-development"
        },
        {
          "type": "doc",
          "id": "developer/regression-tests"
        },
        {
          "type": "doc",
          "id": "developer/running-benchmarks"
        },
        {
          "type": "doc",
          "id": "developer/website-development"
        }
      ]
    },
    {
      "type": "doc",
      "id": "glossary/glossary"
    }
  ]
};

export default sidebars;
