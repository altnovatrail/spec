# A trial format

A small format for the tests of format-check. It lists its rules in tables, as the text of the module format does.

## 4. Writing a module

| ID | Rule |
|---|---|
| `yaml.encoding` | The file MUST be UTF-8, with no byte order mark. |
| `yaml.printable` | Every character of the file MUST be in the printable set of YAML. |
| `yaml.single-document` | The file MUST hold exactly one document. |
| `yaml.no-directives` | The file MUST NOT contain directives. |
| `yaml.no-anchors` | The file MUST NOT contain anchors or aliases. |
| `yaml.no-tags` | The file MUST NOT contain tags. |
| `yaml.string-keys` | Every key MUST be a string. |
| `yaml.unique-keys` | Two keys of one mapping MUST NOT be the same string. |
| `yaml.json-scalars` | A plain null, true, false or JSON number is that value. |
| `yaml.plain-strings` | Any other plain scalar is a string, written so that every parser reads it so. |
| `yaml.characters` | A key or a string MUST NOT contain a surrogate or a noncharacter. |

## 7. Format rules

| ID | Rule |
|---|---|
| `sample.known-tag` | Every tag of a sample MUST be one its module defines. |

## 10. A module

| Path | Part | Holds |
|---|---|---|
| `manifest.yaml` | `manifest` | The manifest. |
| `sample.yaml` | `sample` | A sample. |
| `samples/<id>.yaml` | `sample` | Samples, a file for each, named by its id. |
| `media/<path>` | — | Pictures and sound. |
| `widgets/<path>` | — | The files of widget kinds. |
| `translations/<path>` | — | The translations of the module, a folder for each language. |
| `LICENSE` | — | The text of the license. |
| `NOTICE` | — | The notices of the licenses. |

| ID | Rule |
|---|---|
| `module.manifest` | The folder of a module MUST hold manifest.yaml. |
| `module.layout` | Every file of a module MUST stand at a path of the layout. |
| `module.file-ids` | A file at a path with <id> MUST hold that name in its id. |
| `module.media` | A media file MUST stand at a media path and begin with its format's signature. |
| `module.license` | The folder of a module MUST hold LICENSE, not empty. |
| `module.plain-text` | LICENSE and NOTICE MUST be UTF-8 with no byte order mark and no carriage return. |
| `module.fixed-set` | A module whose manifest names the selection fixed MUST hold a task and no template. |
| `module.examples` | Every example the manifest names MUST be a task of the module, no template, with no age categories of its own. |
| `module.widgets` | Each widget kind a lesson or a task stands on MUST have its bundle, its bundle's file and its handles file in widgets/, and nothing else MAY stand there. |
| `module.widget-numbers` | Every number of a widget kind's JSON MUST be an integer that the canonical text writes. |
| `module.translations` | translations/ MUST hold a folder for each language the manifest names, with a file for every file of a part that holds a text, and nothing else. |
| `module.translation-texts` | A file of a translation MUST hold the texts of its base at their places and nothing else, and the part in its language MUST pass the part's schema. |

## 11. The manifest

| ID | Rule |
|---|---|
| `manifest.format-version` | The manifest MUST name a format version that the reader reads. |
