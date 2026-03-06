<!-- ========================================= -->
<!-- SERIES 2 — PROJECTS SECTION (AIO FILE)  -->
<!-- ========================================= -->

<!-- 
Right now this can live inside App.vue.
Later, we will move it into its own component file.

What we are learning in this file:
1. What an array is
2. What an object is
3. What an array of objects is
4. How to loop using v-for
5. Why we need :key
-->

<script setup>

/*
=====================================================
PART 1 — THE DATA (JavaScript)
=====================================================

We are creating a variable called "projects".

const → means this variable cannot be reassigned later.
projects → the name of our variable.
= → we are assigning a value.
[ ] → this means it is an ARRAY.

An array is a list that holds multiple items.
*/

const projects = [

  /*
  Each item inside this array is an OBJECT.
  Objects use curly braces { }.

  This first object represents ONE project.
  */

  {
    id: 1,
    /*
    id → a unique number for this project.
    Vue will use this later as a :key.
    Every object needs a unique id.
    */

    name: 'This Portfolio',
    /*
    name → the title of the project.
    This is a string (text).
    */

    desc: 'My personal portfolio page built with Vue 3 and Vite.',
    /*
    desc → description of the project.
    Also a string.
    */

    tag: 'Vue 3'
    /*
    tag → short label that describes the tech used.
    */
  },

  /*
  Second object (second project)
  */
  {
    id: 2,
    name: 'Weather App',
    desc: 'A simple app that shows the current weather for any city.',
    tag: 'JavaScript'
  },

  /*
  Third object (third project)
  */
  {
    id: 3,
    name: 'To-Do List',
    desc: 'A task manager with add, complete, and delete features.',
    tag: 'Vue 3'
  }

]

/*
IMPORTANT UNDERSTANDING:

projects → ARRAY (a list)

Inside projects →
multiple OBJECTS (each project)

Each object has:
- id
- name
- desc
- tag

This structure is called:
ARRAY OF OBJECTS
*/

</script>


<template>

  <!--
  =====================================================
  PART 2 — THE TEMPLATE (HTML + Vue)
  =====================================================
  -->

  <section class="section">

    <h2>Projects</h2>
    <p class="intro">
      A few things I've built while learning.
    </p>

    <!--
    We now want to DISPLAY the projects array.

    v-for = Vue's loop system.

    project in projects means:

    projects → the ARRAY we created above
    project → temporary variable
               representing ONE object at a time
    -->

    <ul class="project-list">

      <li
        v-for="project in projects"
        :key="project.id"
        class="project-item"
      >

        <!--
        WHY :key="project.id" ?

        Vue needs a unique identifier for each loop item.
        This helps Vue track which item changes.

        project.id →
        accesses the id property from each object.
        -->

        <!--
        {{ }} is called MUSTACHE SYNTAX.
        It allows us to display JavaScript data in HTML.
        -->

        <div class="project-name">
          {{ project.name }}
        </div>

        <!--
        project.name →
        Access the "name" property of the current object.
        -->

        <div class="project-desc">
          {{ project.desc }}
        </div>

        <!--
        project.desc →
        Access the "desc" property.
        -->

        <span class="project-tag">
          {{ project.tag }}
        </span>

        <!--
        project.tag →
        Access the "tag" property.
        -->

      </li>

    </ul>

  </section>

</template>


<style scoped>

/*
=====================================================
PART 3 — THE STYLE Practice, easy with given property and value already.
=====================================================

scoped →
Means these styles only apply to THIS file.
They will not affect other components.
*/
/* --- SECTION --- */
.section {
  /* MIN HEIGHT */
    /* Property: min-height. Value: 100vh */
    /* Question hint: How can I make a section take at least the full height of the screen in CSS? */

    /* YOUR ANSWER BELOW */


  /* PADDING */
    /* Property: padding. Value: 4rem 3rem */
    /* Question hint: How do I add space inside a div in CSS? */

    /* YOUR ANSWER BELOW */


  /* BACKGROUND COLOR USING A VARIABLE */
    /* Property: background-color. Value: var(--white) */
    /* Question hint: How do I use CSS variables for colors? */

    /* YOUR ANSWER BELOW */


  /* FLEXBOX LAYOUT */
    /* Property: display. Value: flex */
    /* Question hint: How do I make a container use flexbox in CSS? */

    /* YOUR ANSWER BELOW */


  /* STACK ITEMS VERTICALLY */
    /* Property: flex-direction. Value: column */
    /* Question hint: How do I stack flex items vertically? */

    /* YOUR ANSWER BELOW */


  /* CENTER CONTENT VERTICALLY */
    /* Property: justify-content. Value: center */
    /* Question hint: How do I vertically center content inside a flex container? */

    /* YOUR ANSWER BELOW */
}

/* --- SECTION TITLE --- */
h2 {
  /* TEXT SIZE */
    /* Property: font-size. Value: 2rem */
    /* Question hint: How do I make headings bigger using rem units? */

    /* YOUR ANSWER BELOW */


  /* FONT WEIGHT */
    /* Property: font-weight. Value: 700 */
    /* Question hint: How do I make text bold using numeric font-weight? */

    /* YOUR ANSWER BELOW */


  /* TEXT COLOR */
    /* Property: color. Value: var(--dark) */
    /* Question hint: How do I use a CSS variable for text color? */

    /* YOUR ANSWER BELOW */


  /* SPACING BELOW */
    /* Property: margin-bottom. Value: 0.75rem */
    /* Question hint: How do I add space below an element in CSS? */

  /* YOUR ANSWER BELOW */
}

/* --- INTRO PARAGRAPH --- */
.intro {
  /* TEXT SIZE */
    /* Property: font-size. Value: 1rem */
    /* Question hint: What is the default text size in rem in CSS? */

    /* YOUR ANSWER BELOW */


  /* TEXT COLOR */
    /* Property: color. Value: var(--muted) */
    /* Question hint: How do I use a variable as a text color? */

    /* YOUR ANSWER BELOW */


  /* SPACING BELOW */
    /* Property: margin-bottom. Value: 2rem */
    /* Question hint: How do I add space under a paragraph? */

    /* YOUR ANSWER BELOW */
}

/* --- PROJECT LIST (UL) --- */
.project-list {
  /* LIST STYLE */
    /* Property: list-style. Value: none */
    /* Question hint: How do you remove the default bullet points from a <ul>? */

    /* YOUR ANSWER BELOW */


  /* FLEXBOX LAYOUT */
    /* Property: display. Value: flex */
    /* Question hint: How do I make a container use flexbox to arrange the list items? */

    /* YOUR ANSWER BELOW */


  /* STACK ITEMS VERTICALLY */
    /* Property: flex-direction. Value: column */
    /* Question hint: How do we stack the project cards vertically on top of each other? */

    /* YOUR ANSWER BELOW */


  /* GAP BETWEEN ITEMS */
    /* Property: gap. Value: 1rem */
    /* Question hint: How do you add space between list items when using flexbox? */

    /* YOUR ANSWER BELOW */


  /* MAX WIDTH */
    /* Property: max-width. Value: 560px */
    /* Question hint: How do you prevent the list from growing too wide on large screens? */

    /* YOUR ANSWER BELOW */
}

/* --- PROJECT ITEM (LI) --- */
.project-item {
  /* INNER SPACING */
    /* Property: padding. Value: 1.2rem 1.4rem */
    /* Question hint: How do you add space inside the card (top/bottom and left/right)? */

    /* YOUR ANSWER BELOW */


  /* BACKGROUND COLOR */
    /* Property: background-color. Value: var(--light) */
    /* Question hint: How do you set the background color of the card using a variable? */

    /* YOUR ANSWER BELOW */


  /* BORDER */
    /* Property: border. Value: 1px solid var(--border) */
    /* Question hint: How do you add a thin solid border around the card using a variable? */

    /* YOUR ANSWER BELOW */


  /* ROUNDED CORNERS */
    /* Property: border-radius. Value: 8px */
    /* Question hint: How do you slightly round the corners of the project card? */

    /* YOUR ANSWER BELOW */
}

/* --- PROJECT NAME --- */
.project-name {
  /* TEXT SIZE */
    /* Property: font-size. Value: 1rem */
    /* Question hint: How do you set the font size for the project title? */

    /* YOUR ANSWER BELOW */


  /* FONT WEIGHT */
    /* Property: font-weight. Value: 600 */
    /* Question hint: How do you make the title text slightly bolder than normal? */

    /* YOUR ANSWER BELOW */


  /* TEXT COLOR */
    /* Property: color. Value: var(--dark) */
    /* Question hint: How do you set the text color of the title using a variable? */

    /* YOUR ANSWER BELOW */


  /* SPACING BELOW */
    /* Property: margin-bottom. Value: 0.3rem */
    /* Question hint: How do you add a little bit of space below the title? */

    /* YOUR ANSWER BELOW */
}

/* --- PROJECT DESCRIPTION --- */
.project-desc {
  /* TEXT SIZE */
    /* Property: font-size. Value: 0.88rem */
    /* Question hint: How do you make the description text slightly smaller than the default? */

    /* YOUR ANSWER BELOW */


  /* TEXT COLOR */
    /* Property: color. Value: var(--muted) */
    /* Question hint: How do you use a variable for the description text color? */

    /* YOUR ANSWER BELOW */


  /* LINE HEIGHT */
    /* Property: line-height. Value: 1.6 */
    /* Question hint: How do you make the description easier to read by increasing the space between lines? */

    /* YOUR ANSWER BELOW */


  /* SPACING BELOW */
    /* Property: margin-bottom. Value: 0.6rem */
    /* Question hint: How do you add space below the description text? */

    /* YOUR ANSWER BELOW */
}

/* --- PROJECT TAG --- */
.project-tag {
  /* DISPLAY BEHAVIOR */
    /* Property: display. Value: inline-block */
    /* Question hint: How do you make an element respect padding and margins while still staying inline with text? */

    /* YOUR ANSWER BELOW */


  /* INNER SPACING */
    /* Property: padding. Value: 0.2rem 0.7rem */
    /* Question hint: How do you add a small amount of space inside the tag? */

    /* YOUR ANSWER BELOW */


  /* BACKGROUND COLOR */
    /* Property: background-color. Value: var(--accent) */
    /* Question hint: How do you give the tag a background color that stands out? */

    /* YOUR ANSWER BELOW */


  /* TEXT COLOR */
    /* Property: color. Value: white */
    /* Question hint: How do you ensure the tag text is white? */

    /* YOUR ANSWER BELOW */


  /* ROUNDED CORNERS (PILL SHAPE) */
    /* Property: border-radius. Value: 20px */
    /* Question hint: How do you make the tag corners fully rounded, like a pill? */

    /* YOUR ANSWER BELOW */


  /* TEXT SIZE */
    /* Property: font-size. Value: 0.75rem */
    /* Question hint: How do you make the tag text very small? */

    /* YOUR ANSWER BELOW */


  /* FONT WEIGHT */
    /* Property: font-weight. Value: 600 */
    /* Question hint: How do you make the tag text bolder to improve readability? */

    /* YOUR ANSWER BELOW */
}
</style>