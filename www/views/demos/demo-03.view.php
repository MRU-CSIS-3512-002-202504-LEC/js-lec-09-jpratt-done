<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script type="module" src="/js/demos/demo-01/app.js"></script>
    <link rel="stylesheet" href="/styles/demos/demo-01/demo-01.css">
    <title>DEMO-01</title>
</head>

<body>

    <main>
        <h1>Movie Theatres</h1>
        <fieldset id="provinces">
            <legend>Select a Province</legend>
            <div>
                <input type="radio" id="ab" name="province" value="AB">
                <label for="ab">Alberta</label>
            </div>
            <div>
                <input type="radio" id="bc" name="province" value="BC">
                <label for="bc">British Columbia</label>
            </div>
        </fieldset>
        <div id="theatres">
            <!-- Movie theatres will be displayed here -->
        </div>
    </main>

</body>

</html>