
const ppro = require("premierepro");

const button1 = document.getElementById("testButton");
const button2 = document.getElementById("testButton2");
const message = document.getElementById("message");

let sequence = undefined;

button1.addEventListener("click", async () => {
    try {
        message.textContent = "Selecting A2 clips...";

        const project = await ppro.Project.getActiveProject();
        sequence = await project.getActiveSequence();

        if (!sequence) {
            throw new Error("No active sequence found.");
        }

        // Get A2 track (index 1)
        const audioTrack = await sequence.getAudioTrack(0);

        // Get all clips on A2
        const clips = audioTrack.getTrackItems(
            ppro.Constants.TrackItemType.CLIP,
            false
        );

        if (clips.length === 0) {
            throw new Error("No clips found on A2.");
        }

        // Clear previous selection
        await sequence.clearSelection();

        // Get Premiere's current selection object
        const selection = await sequence.getSelection();

        // Add all A2 clips
        clips.forEach(clip => {
            selection.addItem(clip);
        });

        // Apply selection to timeline
        const result = await sequence.setSelection(selection);

        if (!result) {
            throw new Error("Premiere could not select the clips.");
        }

        message.textContent = `Selected ${clips.length} clips on A2!`;

    } catch (error) {
        console.error(error);
        message.textContent = `Error: ${error.message}`;
    }
});


button2.addEventListener("click", async () => {
    await sequence.clearSelection();
     message.textContent = `Cleard sequence selection`;

    });