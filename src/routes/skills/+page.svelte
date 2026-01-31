<script lang="ts">
	import { MY_SKILLS } from '$lib/skills.params';
	import Chip from '$lib/components/Chip/Chip.svelte';
	
	const skills = MY_SKILLS;
</script>

<div class="skills">
	<h1>My Skills</h1>
	<div class="skills-list">
		{#each skills as skill}
			<Chip>{skill.name}</Chip>
		{/each}
	</div>
</div>

<style lang="scss">
	.skills {
		padding: 20px;
	}
	.skills-list {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		justify-content: center;
	}
</style>