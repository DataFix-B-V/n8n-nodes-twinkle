# @datafix/n8n-nodes-twinkle

[![npm version](https://img.shields.io/npm/v/@datafix/n8n-nodes-twinkle)](https://www.npmjs.com/package/@datafix/n8n-nodes-twinkle)
[![npm downloads](https://img.shields.io/npm/dt/@datafix/n8n-nodes-twinkle)](https://www.npmjs.com/package/@datafix/n8n-nodes-twinkle)
[![GitHub stars](https://img.shields.io/github/stars/DataFix-B-V/n8n-nodes-twinkle)](https://github.com/DataFix-B-V/n8n-nodes-twinkle)
[![GitHub issues](https://img.shields.io/github/issues/DataFix-B-V/n8n-nodes-twinkle)](https://github.com/DataFix-B-V/n8n-nodes-twinkle/issues)

Twinkle is an n8n community node that brings a little Christmas magic to your workflows. Decorate your n8n canvas with colorful Christmas baubles, blinking lights, sparkling ornaments, animated candles, tree toppers and more.

What started at DataFix as a simple Christmas tree inside n8n quickly spiraled into an entire custom node dedicated to spreading holiday cheer.

Because not every node needs to automate something. 🎄

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/n8n-community-license/) workflow automation platform.
<h2 align="center">Happy Holidays from the <a href="https://datafix.nl/">DataFix Team</a>!</h2>

<p align="center">
	<a href="https://datafix.nl/">
		<img src="https://raw.githubusercontent.com/DataFix-B-V/n8n-nodes-twinkle/main/media/datafix_winking.gif" alt="DataFix Winking Logo" width="150"/>
	</a>
</p>

## The n8n Chaos Tree

Tell me you're a team of automation nerds without telling me you're a team of automation nerds.

We built an interactive Christmas tree inside n8n!

What started as a simple, no-frills workflow quickly spiraled into developing a dedicated custom node that brings festive decorations straight into the n8n canvas.

See Twinkle in action:

### With Background

<!-- Upload video_withbackground.mp4 here using the GitHub README web editor. Leave the generated attachment URL on its own line. -->

[Open original MP4](https://github.com/DataFix-B-V/n8n-nodes-twinkle/blob/main/media/video_withbackground.mp4)

### Without Background

<!-- Upload video_withoutbackground.mp4 here using the GitHub README web editor. Leave the generated attachment URL on its own line. -->

[Open original MP4](https://github.com/DataFix-B-V/n8n-nodes-twinkle/blob/main/media/video_withoutbackground.mp4)

## Table of Contents

- [@datafix/n8n-nodes-twinkle](#datafixn8n-nodes-twinkle)
  - [The n8n Chaos Tree](#the-n8n-chaos-tree)
    - [With Background](#with-background)
    - [Without Background](#without-background)
  - [Table of Contents](#table-of-contents)
  - [Installation](#installation)
  - [Features](#features)
  - [Decorations](#decorations)
    - [Christmas Baubles](#christmas-baubles)
    - [Christmas Lights](#christmas-lights)
    - [Candles](#candles)
    - [Tree Toppers](#tree-toppers)
    - [Tree Parts](#tree-parts)
    - [Ornaments](#ornaments)
  - [Customization](#customization)
    - [Colors](#colors)
    - [Animation Intervals](#animation-intervals)
    - [Expressions](#expressions)
  - [Workflow Connections](#workflow-connections)
  - [Usage](#usage)
  - [Resources](#resources)
  - [About DataFix](#about-datafix)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

To install Twinkle on an n8n instance that supports installation of this community package:

1. Open your n8n instance.
2. Navigate to **Settings > Community Nodes**.
3. Select **Install**.
4. Enter the following package name: `@datafix/n8n-nodes-twinkle`.
5. Confirm the installation.

Once installed, search for **Twinkle** in the node picker.

## Features

- Customizable Christmas decorations directly on the n8n canvas.
- Multiple decoration types, colors and animation states.
- Configurable animation intervals.
- Animated SVG icons.
- Independently configurable input and output connections.
- Item passthrough without modifying incoming data.
- Purely decorative nodes without workflow connections.
- No credentials or external services required.

## Decorations

### Christmas Baubles

Colorful Christmas baubles available in three states:

| State | Description |
| --- | --- |
| On | A classic, brightly colored Christmas bauble. |
| Off | A darkened Christmas bauble. |
| Animated | A sparkling Christmas bauble. |

### Christmas Lights

Traditional Christmas lights available in three states:

| State | Description |
| --- | --- |
| On | Permanently illuminated. |
| Off | Switched off. |
| Animated | Blinking at a configurable interval. |

### Candles

Christmas candles with animated flames and a golden candle holder.

| State | Description |
| --- | --- |
| On | An animated, flickering flame. |
| Off | An extinguished candle. |

The flame animation interval can be customized.

### Tree Toppers

Finish your Christmas tree with one of the available tree toppers:

- Christmas Star
- n8n Logo
- Classic n8n Logo
- DataFix Logo
- DataFix Logo (Winking)

The Christmas Star and both n8n logos support On, Off and Animated states.

### Tree Parts

Build your own Christmas tree using individual tree parts:

- Tree Tip
- Left Branch
- Center Branch
- Right Branch
- Trunk

Combine and arrange these elements to create a Christmas tree of any shape or size.

### Ornaments

Add some extra festive detail with a selection of Christmas ornaments:

- Candy Cane
- Christmas Stocking
- Gift
- Gingerbread Man
- Golden Bell
- Snowflake

## Customization

### Colors

Christmas baubles and lights are available in the following colors:

- Red
- Green
- Blue
- Gold
- Silver
- Purple
- Pink
- White

### Animation Intervals

Supported decorations can be animated using the following intervals:

| Milliseconds | Seconds |
| --- | --- |
| 100 ms | 0.1 s |
| 250 ms | 0.25 s |
| 500 ms | 0.5 s |
| 750 ms | 0.75 s |
| 1000 ms | 1 s |
| 1500 ms | 1.5 s |
| 2000 ms | 2 s |
| 3000 ms | 3 s |
| 4000 ms | 4 s |
| 5000 ms | 5 s |

### Expressions

Supported decoration parameters can be configured using expressions.

> [!NOTE]
> Dropdown expressions only support values defined within the Twinkle node.
> Custom values, such as unsupported colors or animation intervals, are not supported.
> Referencing execution data from other nodes is not supported when determining the appearance of a decoration.

## Workflow Connections

By default, Twinkle is purely decorative and has no input or output connections.

Both connections can be enabled independently using the **Enable Input** and **Enable Output** toggles.

| Enable Input | Enable Output | Behavior |
| --- | --- | --- |
| Disabled | Disabled | Purely decorative. |
| Enabled | Disabled | Receives items without forwarding them. |
| Disabled | Enabled | Produces no items. |
| Enabled | Enabled | Passes incoming items through unchanged. |

When both connections are enabled, Twinkle acts as a simple passthrough node, preserving incoming item data without performing any transformations.

This allows you to incorporate Christmas decorations directly into functional workflows without modifying the data passing through them.

## Usage

1. Add a Twinkle node to your workflow.
2. Select your preferred decoration type.
3. Customize its color, state and animation interval where available.
4. Enable input and output connections if needed.
5. Position the decoration on your workflow canvas.
6. Repeat until your workflow is sufficiently festive.

Build a traditional Christmas tree, decorate an existing workflow, or create your own completely chaotic Christmas masterpiece.

The only limit is your imagination and the size of your n8n canvas.

## Resources

- [DataFix](https://datafix.nl/)
- [n8n](https://n8n.io/)
- [n8n Community Nodes Documentation](https://docs.n8n.io/integrations/#community-nodes)
- [n8n Community Forum](https://community.n8n.io/)
- [GitHub Repository](https://github.com/DataFix-B-V/n8n-nodes-twinkle)
- [npm Package](https://www.npmjs.com/package/@datafix/n8n-nodes-twinkle)
- [Report an Issue](https://github.com/DataFix-B-V/n8n-nodes-twinkle/issues)

## About DataFix

At DataFix, we wanted to share some holiday cheer with our clients and partners all over the world, and a physical tree in the office just wasn't going to cut it.

What started as a small internal Christmas project quickly became something we wanted to share with the entire n8n community.

Twinkle is our way of giving something fun back to the community.

We can't wait to see what you create with it!

---

<p align="center">
	Made with holiday spirit by <a href="https://datafix.nl/">DataFix</a>.
</p>
