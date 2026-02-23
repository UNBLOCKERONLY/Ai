const express = require('express');
const archiver = require('archiver');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static('public'));

// Test route to verify server is working
app.get('/api/test', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running!' });
});

// Ensure temp directory exists
const tempDir = path.join(__dirname, 'temp');
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

// Mod generation functions
function generateModFiles(modConfig) {
  const modId = modConfig.modId || 'examplemod';
  const modName = modConfig.modName || 'Example Mod';
  const modVersion = modConfig.modVersion || '1.0.0';
  const author = modConfig.author || 'Mod Maker';
  const description = modConfig.description || 'A generated mod';
  
  const modFiles = {};
  
  // Generate build.gradle (Fabric mod)
  modFiles['build.gradle'] = generateBuildGradle(modId, modName, modVersion);
  
  // Generate gradle.properties
  modFiles['gradle.properties'] = generateGradleProperties();
  
  // Generate settings.gradle
  modFiles['settings.gradle'] = generateSettingsGradle(modName);
  
  // Generate src/main/resources/fabric.mod.json
  modFiles['src/main/resources/fabric.mod.json'] = generateFabricModJson(
    modId, modName, modVersion, author, description, modConfig
  );
  
  // Generate main mod class
  const packagePath = modId.replace(/[^a-z0-9]/gi, '').toLowerCase();
  modFiles[`src/main/java/${packagePath}/${modName.replace(/\s+/g, '')}Mod.java`] = 
    generateMainModClass(packagePath, modName.replace(/\s+/g, ''), modConfig);
  
  // Generate items if specified
  if (modConfig.items && modConfig.items.length > 0) {
    modConfig.items.forEach(item => {
      const itemName = item.name.replace(/\s+/g, '');
      modFiles[`src/main/java/${packagePath}/item/${itemName}.java`] = 
        generateItemClass(packagePath, itemName, item);
      modFiles[`src/main/resources/assets/${modId}/models/item/${itemName.toLowerCase()}.json`] = 
        generateItemModel(modId, itemName.toLowerCase());
    });
  }
  
  // Generate blocks if specified
  if (modConfig.blocks && modConfig.blocks.length > 0) {
    modConfig.blocks.forEach(block => {
      const blockName = block.name.replace(/\s+/g, '');
      modFiles[`src/main/java/${packagePath}/block/${blockName}.java`] = 
        generateBlockClass(packagePath, blockName, block);
      modFiles[`src/main/resources/assets/${modId}/models/block/${blockName.toLowerCase()}.json`] = 
        generateBlockModel(modId, blockName.toLowerCase());
      modFiles[`src/main/resources/assets/${modId}/blockstates/${blockName.toLowerCase()}.json`] = 
        generateBlockState(modId, blockName.toLowerCase());
    });
  }
  
  // Generate lang file if there are items or blocks
  if ((modConfig.items && modConfig.items.length > 0) || (modConfig.blocks && modConfig.blocks.length > 0)) {
    modFiles[`src/main/resources/assets/${modId}/lang/en_us.json`] = 
      generateLangFile(modId, modConfig.items || [], modConfig.blocks || []);
  }
  
  return modFiles;
}

function generateBuildGradle(modId, modName, modVersion) {
  return `plugins {
    id 'fabric-loom' version '1.6-SNAPSHOT'
    id 'maven-publish'
}

version = project.mod_version
group = project.maven_group

base {
    archivesName = project.archives_base_name
}

repositories {
    // Add repositories here
}

loom {
    splitEnvironmentSourceSets()
}

dependencies {
    minecraft "com.mojang:minecraft:1.21"
    mappings "net.fabricmc:yarn:1.21+build.1:v2"
    modImplementation "net.fabricmc:fabric-loader:0.16.0"
    
    modImplementation "net.fabricmc.fabric-api:fabric-api:0.102.0+1.21"
}

processResources {
    inputs.property "version", project.version
    inputs.property "minecraft_version", "1.21"
    inputs.property "loader_version", "0.16.0"
    filteringCharset "UTF-8"

    filesMatching("fabric.mod.json") {
        expand "version": project.version,
                "minecraft_version": "1.21",
                "loader_version": "0.16.0"
    }
}

def targetJavaVersion = 21
tasks.withType(JavaCompile).configureEach {
    it.options.encoding = "UTF-8"
    if (targetJavaVersion >= 10 || JavaVersion.current().isJava10Compatible()) {
        it.options.release = targetJavaVersion
    }
}

java {
    def javaVersion = JavaVersion.toVersion(targetJavaVersion)
    sourceCompatibility = javaVersion
    targetCompatibility = javaVersion
    if (JavaVersion.current() < javaVersion) {
        toolchain.languageVersion = JavaToolchainSpec.LanguageVersion.of(targetJavaVersion)
    }
    archivesBaseName = project.archives_base_name
    withSourcesJar()
}

jar {
    from("LICENSE") {
        rename { "${it}_\${project.archivesBaseName}"}
    }
}

publishing {
    publications {
        maven(MavenPublication) {
            from components.java
        }
    }
    repositories {
    }
}
`;
}

function generateGradleProperties() {
  return `# Done to increase the memory available to gradle.
org.gradle.jvmargs=-Xmx1G
org.gradle.parallel=true

# Fabric Properties
# Check these on https://fabricmc.net/develop
minecraft_version=1.21
yarn_mappings=1.21+build.1+v2
loader_version=0.16.0

# Mod Properties
mod_version=1.0.0
maven_group=com.example
archives_base_name=mod
`;
}

function generateSettingsGradle(modName) {
  return `pluginManagement {
    repositories {
        maven {
            name = 'Fabric'
            url = 'https://maven.fabricmc.net/'
        }
        mavenCentral()
        gradlePluginPortal()
    }
}

rootProject.name = '${modName.replace(/\s+/g, '')}'
`;
}

function generateFabricModJson(modId, modName, modVersion, author, description, modConfig) {
  const items = modConfig.items || [];
  const blocks = modConfig.blocks || [];
  
  return JSON.stringify({
    "schemaVersion": 1,
    "id": modId,
    "version": modVersion,
    "name": modName,
    "description": description,
    "authors": [author],
    "contact": {
      "homepage": "",
      "sources": ""
    },
    "license": "MIT",
    "icon": "assets/" + modId + "/icon.png",
    "environment": "*",
    "entrypoints": {
      "main": [
        modId.replace(/[^a-z0-9]/gi, '').toLowerCase() + "." + modName.replace(/\s+/g, '') + "Mod"
      ]
    },
    "mixins": [],
    "depends": {
      "fabricloader": ">=0.16.0",
      "fabric-api": "*",
      "minecraft": "~1.21",
      "java": ">=21"
    },
    "suggests": {}
  }, null, 2);
}

function generateMainModClass(packagePath, modName, modConfig) {
  const items = modConfig.items || [];
  const blocks = modConfig.blocks || [];
  
  let itemRegistrations = '';
  let blockRegistrations = '';
  
  items.forEach(item => {
    const itemName = item.name.replace(/\s+/g, '');
    itemRegistrations += `    public static final Item ${itemName.toUpperCase()} = registerItem("${itemName.toLowerCase()}", new ${packagePath}.item.${itemName}(new Item.Settings()));\n`;
  });
  
  blocks.forEach(block => {
    const blockName = block.name.replace(/\s+/g, '');
    blockRegistrations += `    public static final Block ${blockName.toUpperCase()} = registerBlock("${blockName.toLowerCase()}", new ${packagePath}.block.${blockName}(AbstractBlock.Settings.create().strength(${block.hardness || 1.5f})));\n`;
  });
  
  return `package ${packagePath};

import net.fabricmc.api.ModInitializer;
import net.fabricmc.fabric.api.itemgroup.v1.ItemGroupEvents;
import net.minecraft.block.AbstractBlock;
import net.minecraft.block.Block;
import net.minecraft.item.Item;
import net.minecraft.item.ItemGroups;
import net.minecraft.registry.Registries;
import net.minecraft.registry.Registry;
import net.minecraft.util.Identifier;

public class ${modName}Mod implements ModInitializer {
    public static final String MOD_ID = "${modConfig.modId || 'examplemod'}";
    
${itemRegistrations}
${blockRegistrations}
    
    @Override
    public void onInitialize() {
        System.out.println("Initializing ${modName} Mod!");
        
        // Register items to creative tabs
        ItemGroupEvents.modifyEntriesEvent(ItemGroups.INGREDIENTS).register(entries -> {
${items.map(item => {
    const itemName = item.name.replace(/\s+/g, '');
    return `            entries.add(${itemName.toUpperCase()});`;
}).join('\n')}
        });
    }
    
    private static Item registerItem(String name, Item item) {
        return Registry.register(Registries.ITEM, Identifier.of(MOD_ID, name), item);
    }
    
    private static Block registerBlock(String name, Block block) {
        return Registry.register(Registries.BLOCK, Identifier.of(MOD_ID, name), block);
    }
}
`;
}

function generateItemClass(packagePath, itemName, itemConfig) {
  return `package ${packagePath}.item;

import net.minecraft.item.Item;

public class ${itemName} extends Item {
    public ${itemName}(Settings settings) {
        super(settings);
    }
}
`;
}

function generateBlockClass(packagePath, blockName, blockConfig) {
  return `package ${packagePath}.block;

import net.minecraft.block.Block;
import net.minecraft.block.BlockState;
import net.minecraft.block.ShapeContext;
import net.minecraft.util.math.BlockPos;
import net.minecraft.util.shape.VoxelShape;
import net.minecraft.world.BlockView;

public class ${blockName} extends Block {
    public ${blockName}(Settings settings) {
        super(settings);
    }
    
    @Override
    public VoxelShape getOutlineShape(BlockState state, BlockView world, BlockPos pos, ShapeContext context) {
        return Block.createCuboidShape(0, 0, 0, 16, 16, 16);
    }
}
`;
}

function generateItemModel(modId, itemName) {
  return JSON.stringify({
    "parent": "item/generated",
    "textures": {
      "layer0": modId + ":item/" + itemName
    }
  }, null, 2);
}

function generateBlockModel(modId, blockName) {
  return JSON.stringify({
    "parent": "block/cube_all",
    "textures": {
      "all": modId + ":block/" + blockName
    }
  }, null, 2);
}

function generateBlockState(modId, blockName) {
  return JSON.stringify({
    "variants": {
      "": {
        "model": modId + ":block/" + blockName
      }
    }
  }, null, 2);
}

function generateLangFile(modId, items, blocks) {
  const translations = {};
  items.forEach(item => {
    const itemName = item.name.toLowerCase().replace(/\s+/g, '');
    translations[`item.${modId}.${itemName}`] = item.name;
  });
  blocks.forEach(block => {
    const blockName = block.name.toLowerCase().replace(/\s+/g, '');
    translations[`block.${modId}.${blockName}`] = block.name;
  });
  return JSON.stringify(translations, null, 2);
}

// API endpoint to generate mod
app.post('/api/generate-mod', async (req, res) => {
  try {
    const modConfig = req.body;
    
    // Validate required fields
    if (!modConfig.modId || !modConfig.modName) {
      return res.status(400).json({ error: 'modId and modName are required' });
    }
    
    // Generate mod files
    const modFiles = generateModFiles(modConfig);
    
    // Create temporary directory for this mod
    const modId = crypto.randomBytes(16).toString('hex');
    const modDir = path.join(tempDir, modId);
    fs.mkdirSync(modDir, { recursive: true });
    
    // Write all files
    for (const [filePath, content] of Object.entries(modFiles)) {
      const fullPath = path.join(modDir, filePath);
      const dir = path.dirname(fullPath);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(fullPath, content);
    }
    
    // Create ZIP file
    const zipPath = path.join(tempDir, `${modId}.zip`);
    const output = fs.createWriteStream(zipPath);
    const archive = archiver('zip', { zlib: { level: 9 } });
    
    await new Promise((resolve, reject) => {
      archive.pipe(output);
      
      output.on('close', () => {
        resolve();
      });
      
      archive.on('error', (err) => {
        reject(err);
      });
      
      archive.directory(modDir, false);
      archive.finalize();
    });
    
    // Send ZIP file
    res.download(zipPath, `${modConfig.modName.replace(/\s+/g, '')}-${modConfig.modVersion || '1.0.0'}.zip`, (err) => {
      // Cleanup
      setTimeout(() => {
        fs.rmSync(modDir, { recursive: true, force: true });
        if (fs.existsSync(zipPath)) {
          fs.unlinkSync(zipPath);
        }
      }, 5000);
      if (err) {
        console.error('Download error:', err);
      }
    });
    
  } catch (error) {
    console.error('Error generating mod:', error);
    res.status(500).json({ error: 'Failed to generate mod: ' + error.message });
  }
});

// Check if public directory exists
const publicDir = path.join(__dirname, 'public');
if (!fs.existsSync(publicDir)) {
  console.error('ERROR: public directory not found!');
  console.error('Please make sure the public folder exists with index.html');
  process.exit(1);
}

app.listen(PORT, '0.0.0.0', () => {
  console.log('='.repeat(50));
  console.log(`✓ Server started successfully!`);
  console.log(`✓ Minecraft Mod Maker server running`);
  console.log(`✓ Listening on port ${PORT}`);
  console.log('='.repeat(50));
  console.log(`\nOpen your browser and go to:`);
  console.log(`  → http://localhost:${PORT}`);
  console.log(`  → http://127.0.0.1:${PORT}`);
  console.log(`\nTest endpoint: http://localhost:${PORT}/api/test`);
  console.log('='.repeat(50));
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n❌ ERROR: Port ${PORT} is already in use!`);
    console.error(`   Try changing PORT in server.js to a different number (like 3002, 8080, etc.)\n`);
  } else {
    console.error(`\n❌ ERROR starting server:`, err.message);
  }
  process.exit(1);
});
